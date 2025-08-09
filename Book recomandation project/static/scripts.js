// Confirm before delete
document.addEventListener('DOMContentLoaded', () => {
    const deleteLinks = document.querySelectorAll('a.btn-danger');

    deleteLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const confirmed = confirm('Are you sure you want to delete this book?');
            if (!confirmed) {
                event.preventDefault();
            }
        });
    });
});
