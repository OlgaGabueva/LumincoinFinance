
import {Login} from "./components/login.js";
import {Main} from "./components/main.js";
import {Operations} from "./components/operations.js";
import {Categories} from "./components/categories.js";


export class Router {
    constructor() {
        this.contentElement = document.getElementById('content');
        this.stylesElement = document.getElementById('styles');



        this.routes = [
            {
                route: '#/',
                template: 'templates/login.html',
                styles: 'styles/css/login.css',
                load: () => {
                    new Login('login');

                }
            },
            {
                route: '#/registration',
                template: 'templates/registration.html',
                styles: 'styles/css/login.css',
                load: () => {
                    new Login('signup');

                }
            },
            {
                route: '#/main',
                template: 'templates/main.html',
                styles: 'styles/css/main.css',
                load: () => {
                    new Main();

                }
            },
            {
                route: '#/operations',
                template: 'templates/operations.html',
                styles: 'styles/css/operations.css',
                load: () => {
                    new Operations();

                }
            },
            {
                route: '#/income',
                template: 'templates/income.html',
                styles: '',
                load: () => {
                    new Categories('income');

                }
            },
            {
                route: '#/expense',
                template: 'templates/expense.html',
                styles: '',
                load: () => {
                    new Categories('expense');

                }
            },
        ]
    }

    async openRoute() {
         // const urlRoute = window.location.hash.split('?')[0];

        // if (urlRoute === '#/logout') {
        //     await Auth.logout();
        //     window.location.href = '#/';
        //     return false;
        // }

        const urlRoute = window.location.hash;




        const newRoute = this.routes.find(item => {
            return item.route === urlRoute;
        })

        if (!newRoute) {
            window.location.href ='#/';
            return;
        }

        this.contentElement.innerHTML = await fetch ( newRoute.template).then(response => response.text());
        this.stylesElement.setAttribute('href', newRoute.styles);




        // const userInfo = Auth.getUserInfo();
        // const accessToken = localStorage.getItem(Auth.accessTokenKey);
        // if (userInfo && accessToken) {
        //     this.profileElement.style.display ='flex';
        //     this.profileFullNameElement.innerText = userInfo.fullName;
        // } else {
        //     this.profileElement.style.display ='none';
        // }


        newRoute.load();

    }


}
