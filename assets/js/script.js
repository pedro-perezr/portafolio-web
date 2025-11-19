// cuando el documento esté listo
$(document).ready(function() {

    // Validar el formulario de contacto
    $('#contact-form').on('submit', function(e) {
        e.preventDefault()

        // inputs y sus valores
        const nombrev  = $('#nombre').val().trim()
        const correov  = $('#correo').val().trim()
        const mensajev = $('#mensaje').val().trim()

        // if / else
        if (nombrev === '' || correov === '' || mensajev === '') {

            $('#form-msg').html(`
                <div class="alert alert-danger" role="alert">
                    Por favor completa todos los campos.
                </div>
            `)

        } else {

            $('#form-msg').html(`
                <div class="alert alert-success" role="alert">
                    ¡Listo, ${nombrev}! Tu mensaje fue enviado con éxito. 🙌
                </div>
            `)

            // reset del formulario
            $('#contact-form')[0].reset()
            $('#nombre').focus()
        }
    })

    // smooth scroll
    $('.navbar .nav-link').on('click', function(e) {
        // href
        const destino = $(this).attr('href')

        if (destino && destino.startsWith('#')) {
            e.preventDefault()

            const seccion = $(destino)

            if (seccion.length) {
                $('html, body').animate({
                    scrollTop: seccion.offset().top - 70
                }, 600)
            }
        }
    })

})
