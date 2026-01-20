$(document).ready(function(){
    $('#signup').validate({
        rules: {
            fname: {
                required: true,
                minlength: 5,
            },
            sname: {
                required: true,
                minlength: 5,
            },
            mobilenum: {
                required: true,
                minlength: 10,
            },
            password: {
                required: true,
                minlenght: 8,
            },
            day: {
                required: true,
            },
            mon:{
                required: true,
            },
            year: {
                required: true,
            }
        },
        messages: {
            fname: {
                required: "please enter the first name",
                minlenght: "please enter minimum 5 letters",
            }
        }
    })
})