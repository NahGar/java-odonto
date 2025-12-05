document.addEventListener('DOMContentLoaded', function () {
    const imageModalElement = document.getElementById('imageModal');
    
    // Verifica si el modal existe en la página actual
    if (imageModalElement) {
        const imageModal = new bootstrap.Modal(imageModalElement);
        const modalImage = document.getElementById('modalImage');

        // Selecciona todos los items del carrusel que deben abrir el modal
        const galleryItems = document.querySelectorAll('.carousel-item');

        galleryItems.forEach(item => {
            // Asegurarse de que el item tiene una imagen adentro
            if (item.querySelector('img')) {
                item.addEventListener('click', function () {
                    // Obtiene la ruta de la imagen del item clickeado
                    const imageSrc = this.querySelector('img').getAttribute('src');
                    
                    // Actualiza la imagen dentro del modal
                    modalImage.setAttribute('src', imageSrc);
                    
                    // Muestra el modal
                    imageModal.show();
                });
            }
        });
    }
});
