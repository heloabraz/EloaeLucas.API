$("#btnPiada").click(function () {

  $.ajax({
    url: "https://official-joke-api.appspot.com/random_joke",
    method: "GET",
    success: function (data) {
      $("#setup").text(data.setup);
      $("#punchline").text(data.punchline);
    },
    error: function () {
      alert("Erro ao carregar piada!");
    }
  });

});