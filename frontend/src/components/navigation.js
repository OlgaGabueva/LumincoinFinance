import {CustomHttp} from "../tokens/custom-http.js";
import config from "../tokens/config.js";
import {Auth} from "../tokens/auth.js";


export class Navigation {

    constructor(page) {


        this.page = page;
        this.menu_open = false;
        console.log(this.menu_open);


        this.navigationMenu();
        this.getBalance();

        const userInfo = Auth.getUserInfo();
        document.getElementById('userName').innerText = userInfo.fullName ;
        console.log(userInfo.fullName );

        this.logoutElement = document.getElementById('logout');
        this.logoutElement.onclick = function () {
            Auth.logout();
            location.href = '#/index';
        };

    }

    navigationMenu() {
        this.buttonElement = document.getElementById('mainButton');
        this.buttonElement.onclick = function () {
            location.href = '#/main';
        };

        this.buttonElement = document.getElementById('operationsButton');
        this.buttonElement.onclick = function () {
             location.href = '#/operations';
         };


        if (this.page === 'income') {
            this.menuOpen();
            document.getElementById('expensesButton').classList.remove('add-style3');
            document.getElementById('incomesButton').classList.add('add-style2');
        }
        if (this.page === 'expense') {
           this.menuOpen();
           document.getElementById('incomesButton').classList.remove('add-style2');
           document.getElementById('expensesButton').classList.add('add-style3');

        }

        const that = this;
        this.buttonElement = document.getElementById('categoriesButton');
        this.buttonElement.onclick = function () {
            if (that.menu_open === true) {
                that.menuClose();
            } else {
                that.menuOpen();
            }
        };



        this.buttonElement = document.getElementById('incomesButton');
        this.buttonElement.onclick = function () {
            location.href = '#/income';
        };

        this.buttonElement = document.getElementById('expensesButton');
        this.buttonElement.onclick = function () {
            location.href = '#/expense';
        };

    }



    menuOpen () {
        document.getElementById('categoriesButton').classList.remove('rounded');
        document.getElementById('categoriesButton').classList.add('add-style1');
        document.getElementById('down_menu').classList.remove('menu_close');
        document.getElementById('additional-border').classList.add('additional-border');
        document.getElementById('svg').classList.remove('rotate');
        this.menu_open = true;


    }

    menuClose () {
        document.getElementById('categoriesButton').classList.add('rounded');
        document.getElementById('categoriesButton').classList.remove('add-style1');
        document.getElementById('down_menu').classList.add('menu_close');
        document.getElementById('additional-border').classList.remove('additional-border');
        document.getElementById('svg').classList.add('rotate');
        this.menu_open = false;

    }



     async getBalance() {
            try {
                const result = await CustomHttp.request(config.host + '/balance','GET' );
                if (result) {
                    document.getElementById('balance').innerText = '' ;
                    document.getElementById('balance').innerText = result.balance ;
                }
            } catch (error) {
                console.log(error);
            }
    }





}