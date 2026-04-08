$(document).ready(function () {

  $.validator.addMethod("cpfValido", function (value) {
    return value.length >= 11; // simplificado
  }, "CPF inválido");

  $("#formCurriculo").validate({
    rules: {
      nome: {
        required: true,
        minlength: 5
      },
      email: {
        required: true,
        email: true
      },
      idade: {
        required: true,
        min: 18,
        max: 65
      },
      telefone: {
        required: true
      },
      cpf: {
        required: true,
        cpfValido: true
      },
      experiencia: {
        required: true,
        minlength: 20
      },
      senha: {
        required: true,
        minlength: 6
      },
      confirmar: {
        equalTo: "#senha"
      }
    },
    messages: {
      nome: "Digite pelo menos 5 caracteres",
      idade: "Idade entre 18 e 65",
      confirmar: "Senhas não coincidem"
    }
  });

});