'use strict';
// No network requests or browser storage. Treat all form content as plain text.
function configureForm(id, fields, onValid) {
  const form = document.getElementById(id);
  form.noValidate = true;
  form.querySelector('button[type="submit"]').disabled = false;
  function errorFor(input) {
    if (!input.value.trim()) return 'Preenche este campo.';
    if (input.validity.typeMismatch) return 'Introduz um endereço de email válido, por exemplo nome@exemplo.pt.';
    if (input.value.length > input.maxLength) return 'Reduz o texto para o limite indicado.';
    return '';
  }
  function validate(input) {
    const error = errorFor(input);
    document.getElementById(input.id + '-error').textContent = error;
    if (error) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return !error;
  }
  fields.forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => {
      if (input.hasAttribute('aria-invalid')) validate(input);
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.map(id => document.getElementById(id)).filter(input => !validate(input));
    if (invalid.length) { invalid[0].focus(); return; }
    onValid(form);
  });
}
const activity = document.getElementById('activity');
function prepareInterest() {
  const subject = 'Inclusivo by Design — ' + activity.value;
  const body = 'Olá, Carla! Gostaria de receber um aviso quando abrirem as inscrições para a seguinte atividade: ' + activity.value + '.';
  document.getElementById('interest').href = 'mailto:carlanave@fcsh.unl.pt?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
activity.addEventListener('change', prepareInterest);
prepareInterest();
const topic = document.getElementById('topic');
function updateTopic() {
  const proposal = topic.value === 'Proposta de masterclass sobre acessibilidade';
  document.getElementById('proposal-help').hidden = !proposal;
  document.getElementById('message-label').textContent = proposal ? 'Proposta de masterclass (obrigatório)' : 'Mensagem (obrigatório)';
  document.getElementById('contact-message').setAttribute('aria-describedby', (proposal ? 'proposal-help ' : '') + 'message-help contact-message-error');
  document.getElementById('contact-result').replaceChildren();
}
document.querySelectorAll('[data-topic]').forEach(link => link.addEventListener('click', () => {
  topic.value = link.dataset.topic;
  updateTopic();
}));
topic.addEventListener('change', updateTopic);
updateTopic();
configureForm('contact-form', ['contact-name', 'contact-email', 'contact-message'], () => {
  const name = document.getElementById('contact-name').value.trim().replace(/[\r\n]/g, ' ');
  const email = document.getElementById('contact-email').value.trim().replace(/[\r\n]/g, ' ');
  const message = document.getElementById('contact-message').value.trim();
  const body = 'Nome: ' + name + '\nEmail de resposta: ' + email + '\n\n' + message;
  const link = document.createElement('a');
  link.href = 'mailto:carlanave@fcsh.unl.pt?subject=' + encodeURIComponent('Inclusivo by Design — ' + topic.value) + '&body=' + encodeURIComponent(body);
  link.textContent = 'Abrir aplicação de email';
  const result = document.getElementById('contact-result');
  result.replaceChildren(document.createTextNode('Mensagem preparada, ainda não enviada. '), link, document.createTextNode('. Revê e conclui o envio na tua aplicação de email. Se não abrir, copia o endereço: carlanave@fcsh.unl.pt.'));
  result.focus();
});
// Invalidate prepared content if the visitor edits the message.
['contact-name', 'contact-email', 'contact-message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById('contact-result').replaceChildren();
  });
});
