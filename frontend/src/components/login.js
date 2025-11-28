import {CustomHttp} from "../tokens/custom-http.js";
import {Auth} from "../tokens/auth.js";
import config from "../tokens/config.js";


export class Login {

    constructor(page) {


        this.page = page;
        this.agreeElement = null;
        this.buttonElement = null;

        const accessToken = localStorage.getItem(Auth.accessTokenKey);
        if ( accessToken) {
            location.href = '#/main';
            return;

        }

        this.fields = [
            {
                name: 'email',
                id:'email',
                element: null,
                regex: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                valid: false,
            },
            {
                name: 'password',
                id:'password',
                element: null,
                regex: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/,
                valid: false,
            }
        ];

        if (this.page === 'signup') {
            this.fields.unshift(
                {
                    name: 'name',
                    id: 'name',
                    element: null,
                    regex: /^([А-ЯA-Z]|[А-ЯA-Z][\x27а-яa-z]{1,}|[А-ЯA-Z][\x27а-яa-z]{1,}\-([А-ЯA-Z][\x27а-яa-z]{1,}|(оглы)|(кызы)))\040[А-ЯA-Z][\x27а-яa-z]{1,}(\040[А-ЯA-Z][\x27а-яa-z]{1,})?$/,
                    valid: false,
                },
                {
                    name: 'confirmPassword',
                    id:'confirm_password',
                    element: null,
                    regex: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/,
                    valid: false,
                }
            )
        }



        const that = this;
        this.fields.forEach( item => {
            item.element = document.getElementById(item.id);
            item.element.onchange = function () {
                that.validateField.call(that, item, this);

            }
        });

        if (this.page === 'login') {
            this.agreeElement = document.getElementById('flexCheckDefault');
            this.agreeElement.onchange = function () {
                that.validateForm();
            };
        }

        this.buttonElement = document.getElementById('button');
        this.buttonElement.onclick = function () {
            that.processForm();
        };


    };

    //---------------------//



    validateField (field,element) {
        if (!element.value || !element.value.match(field.regex)) {
            element.style.borderColor = 'red';
            element.nextElementSibling.style.display='block';
            field.valid = false;
        } else {
            element.style.borderColor = '#dee2e6';
            element.nextElementSibling.style.display='none';
            field.valid = true;

        }
        this.validateForm();
    };

    validateForm () {
        const validForm = this.fields.every(item => item.valid);
        const isValid =  this.agreeElement ? this.agreeElement.checked && validForm : validForm;
        console.log(isValid);
        if (isValid) {
            this.buttonElement.removeAttribute('disabled')
        } else {
            this.buttonElement.setAttribute('disabled', 'disabled')
        }
        return isValid;

    };

    async processForm () {
        if (this.validateForm()) {
            const email = this.fields.find(item => item.name === 'email').element.value;
            const password = this.fields.find(item => item.name === 'password').element.value;


            if (this.page === 'signup') {
                const name =  this.fields.find(item => item.name === 'name').element.value;
                console.log(name);
                console.log(email);
                console.log(password);
                try {
                    const result = await CustomHttp.request( config.host + '/signup', 'POST', {
                        name: name,
                        lastName: name,
                        email: email,
                        password: password,
                        passwordRepeat: password,
                    });
                    if (result) {
                        if (result.error || !result.user) {
                            console.log(result.message);
                        }


                    }
                } catch (error) {

                    return console.log ('Ошибка!  ' + error);
                }
            }


            try {
                const result = await CustomHttp.request( config.host + '/login', 'POST', {
                    email: email,
                    password: password,
                });
                if (result) {
                    if (!result.tokens.accessToken || !result.tokens.refreshToken
                        || !result.user.id|| ! result.user.name) {
                        console.log ('Ошибка в получении пользователя из базы!  ' + error);
                    }

                    Auth.setTokens(result.tokens.accessToken, result.tokens.refreshToken);
                    Auth.setUserInfo({
                        fullName: result.user.name,
                        userId: result.user.id,
                        email: email,
                    })
                    location.href = '#/main';
                }
            } catch (error) {
                console.log ('Ошибка!  ' + error);
            }




        }
    };


}

