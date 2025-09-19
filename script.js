$(document).ready(function(){
    $('form').on('submit', function(e){
        e.preventDefault();

        const novaTarefa = $('#nova-tarefa').val().trim();

        if(novaTarefa !== ''){
            const novoItem = $(`<li style="display: none">${novaTarefa}</li>`);

            $('ul').append(novoItem);

            novoItem.fadeIn(500);

            $('#nova-tarefa').val('');
        } else{
            alert('Por favor, digite uma tarefa!');
        }
    });
});

$(document).on('click', 'li', function(){
    $(this).toggleClass('completed');
});