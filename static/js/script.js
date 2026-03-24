$(document).ready(function() {
    // Form Validation Logic
    $('#feedbackForm').on('submit', function(e) {
        let isValid = true;
        
        // Reset previous validation states
        $('.form-control, .form-select').removeClass('is-invalid');
        
        // Check Student Name
        const name = $('#name').val().trim();
        if (name === "") {
            $('#name').addClass('is-invalid');
            isValid = false;
        }
        
        // Validate Email
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "" || !emailRegex.test(email)) {
            $('#email').addClass('is-invalid');
            isValid = false;
        }
        
        // Check Course Name
        const course = $('#course').val().trim();
        if (course === "") {
            $('#course').addClass('is-invalid');
            isValid = false;
        }
        
        // Check Rating
        const rating = $('#rating').val();
        if (rating === null || rating === "") {
            $('.rating-feedback').show();
            isValid = false;
        } else {
            $('.rating-feedback').hide();
        }
        
        // If not valid, prevent submission
        if (!isValid) {
            e.preventDefault();
            // Optional: Shake effect or alert
            console.log("Validation failed.");
        }
    });

    // Real-time validation feedback (optional UI effect)
    $('.form-control, .form-select').on('input change', function() {
        if ($(this).val().trim() !== "") {
            $(this).removeClass('is-invalid');
        }
    });

    // Star Rating Logic
    const clickSound = new Audio('https://actions.google.com/sounds/v1/ui/casual_ui_menu_click.ogg');

    $('.star-rating i').on('click', function() {
        let rating = $(this).data('rating');
        $('#rating').val(rating).trigger('input');
        $('.rating-feedback').hide();
        
        // Play small click sound
        clickSound.currentTime = 0;
        clickSound.play().catch(e => console.log('Audio play prevented', e));
        
        $('.star-rating i').removeClass('fas text-warning').addClass('far');
        $(this).prevAll().addBack().removeClass('far').addClass('fas text-warning');
    });

    $('.star-rating i').on('mouseover', function() {
        $('.star-rating i').removeClass('fas').addClass('far');
        $(this).prevAll().addBack().removeClass('far').addClass('fas text-warning');
    }).on('mouseout', function() {
        let currentRating = $('#rating').val();
        $('.star-rating i').removeClass('fas text-warning').addClass('far');
        if (currentRating) {
            $('.star-rating i[data-rating="' + currentRating + '"]').prevAll().addBack().removeClass('far').addClass('fas text-warning');
        }
    });
});
