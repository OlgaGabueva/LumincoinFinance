import {CustomHttp} from "../tokens/custom-http";
import {Auth} from "../tokens/auth";
import config from "../tokens/config";
import {Field} from "../types/field.type";


class Login {
    readonly page: string ;
    readonly agreeElement: HTMLInputElement| null = document.getElementById('flexCheckDefault') as HTMLInputElement ;
    readonly buttonElement: HTMLElement|null = document.getElementById('button');
    private fields : Field[]= [] ;

    constructor(page:string) {


        this.page = page;

        const accessToken: string |null = localStorage.getItem(Auth.accessTokenKey);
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
                    regex: /^([А-ЯA-Z]|[А-ЯA-Z][\x27а-яa-z]{1,}|[А-ЯA-Z][\x27а-яa-z]{1,}\-([А-ЯA-Z][\x27а-яa-z]{1,}|(оглы)|(кызы)))\x20[А-ЯA-Z][\x27а-яa-z]{1,}(\x20[А-ЯA-Z][\x27а-яa-z]{1,})?$/,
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

        const that: this = this;
        this.fields.forEach( item => {
            item.element = document.getElementById(item.id);
            if (item.element) {
                item.element.onchange = function ():void {
                    that.validateField.call(that, item, this);
                }
            }
        });

        if (this.page === 'login') {
            if (this.agreeElement) {
                this.agreeElement.onchange = function ():void {
                    that.validateForm();
                };
            }
        }

        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                that.processForm();

            };
        }


    };

    //---------------------//



    validateField (field:Field, element:any): void {
        if (!element.value || !element.value.match(field.regex)) {
            element.style.borderColor = 'red';
            element.nextElementSibling.style.display='block';
            field.valid = false;
        } else {
            element.style.borderColor = '#dee2e6';
            element.nextElementSibling.style.display='none';
            field.valid = true;
        }
        console.log('поле валидное')
        this.validateForm();
    };

    validateForm (): boolean {
        const validForm: boolean = this.fields.every(item => item.valid);
        const isValid: boolean =  this.agreeElement ? this.agreeElement.checked && validForm : validForm;
        console.log(isValid);
        if (isValid) {
            this.buttonElement?.removeAttribute('disabled')
        } else {
            this.buttonElement?.setAttribute('disabled', 'disabled')
        }
        return isValid;
    };

    async processForm () :Promise<void> {
        if (this.validateForm()) {
            console.log('process starting')
            console.log(this.fields);

            const email : string  = (this.fields.find(item => item.name === 'email')?.element as HTMLInputElement).value;
            const password : string= (this.fields.find(item => item.name === 'password')?.element as HTMLInputElement).value;

            console.log(email);
            console.log(password);



            if (this.page === 'signup') {
                const name : string = ( this.fields.find(item => item.name === 'name')?.element as HTMLInputElement).value;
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
                        console.log ('Ошибка в получении пользователя из базы!  ');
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

export default Login

