import {CustomHttp} from "../tokens/custom-http";
import config from "../tokens/config";
import {Auth} from "../tokens/auth";
import {UserInfoType} from "../types/user-info.type";
import {BalanceType} from "../types/balance-response.type";


export class Navigation {
    readonly page:string;
    private menu_open:boolean;
    readonly logoutElement: HTMLElement | null= null;
    private buttonElement: HTMLElement | null = null;



    constructor(page:string) {


        this.page = page;
        this.menu_open = false;
        console.log(this.menu_open);


        this.navigationMenu();
        this.getBalance();

        const userInfo:UserInfoType|null = Auth.getUserInfo();
        if (userInfo) {
            const userName: HTMLElement| null = document.getElementById('userName');
            if (userName) {
                userName.innerText = userInfo.fullName;
                console.log(userInfo.fullName );
            }
        }


        this.logoutElement = document.getElementById('logout');
        if (this.logoutElement) {
            this.logoutElement.onclick = function ():void {
                Auth.logout();
                location.href = '#/index';
            };
        }
    }

    private navigationMenu(): void {
        this.buttonElement = document.getElementById('mainButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                location.href = '#/main';
            };
        }

        this.buttonElement = document.getElementById('operationsButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                location.href = '#/operations';
            };
        }


        if (this.page === 'income') {
            this.menuOpen();
            const expensesButton : HTMLElement| null = document.getElementById('expensesButton');
            if (expensesButton) {
                expensesButton.classList.remove('add-style3');
            }
            const incomesButton : HTMLElement| null = document.getElementById('incomesButton');
            if (incomesButton) {
                incomesButton.classList.add('add-style2');
            }

        }
        if (this.page === 'expense') {
           this.menuOpen();
           const incomesButton : HTMLElement| null = document.getElementById('incomesButton');
           if (incomesButton) {
                incomesButton.classList.remove('add-style2');
           }
           const expensesButton : HTMLElement| null = document.getElementById('expensesButton');
           if (expensesButton) {
                expensesButton.classList.add('add-style3');
           }

        }

        const that:this = this;
        this.buttonElement = document.getElementById('categoriesButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                if (that.menu_open) {
                    that.menuClose();
                } else {
                    that.menuOpen();
                }
            };
        }



        this.buttonElement = document.getElementById('incomesButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                location.href = '#/income';
            };
        }

        this.buttonElement = document.getElementById('expensesButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                location.href = '#/expense';
            };
        }

    }



    private menuOpen() : void {
        const categoriesButton : HTMLElement | null = document.getElementById('categoriesButton');
        if (categoriesButton) {
            categoriesButton.classList.remove('rounded');
            categoriesButton.classList.add('add-style1');
        }
        const downMenu : HTMLElement | null = document.getElementById('down_menu');
        if (downMenu) {
            downMenu.classList.remove('menu_close');
        }
        const edditionalBorder : HTMLElement | null = document.getElementById('edditional-border');
        if (edditionalBorder) {
            edditionalBorder.classList.add('additional-border');
        }
        const svg: HTMLElement | null = document.getElementById('svg');
        if (svg) {
            svg.classList.remove('rotate');
        }

        this.menu_open = true;
    }

    private menuClose () {
        const categoriesButton : HTMLElement | null = document.getElementById('categoriesButton');
        if (categoriesButton) {
            categoriesButton.classList.add('rounded');
            categoriesButton.classList.remove('add-style1');
        }
        const downMenu : HTMLElement | null = document.getElementById('down_menu');
        if (downMenu) {
            downMenu.classList.add('menu_close');
        }
        const edditionalBorder : HTMLElement | null = document.getElementById('edditional-border');
        if (edditionalBorder) {
            edditionalBorder.classList.remove('additional-border');
        }
        const svg: HTMLElement | null = document.getElementById('svg');
        if (svg) {
            svg.classList.add('rotate');
        }
        this.menu_open = false;
    }

     private async getBalance(): Promise<void> {
            try {
                const result: BalanceType = await CustomHttp.request(config.host + '/balance','GET' );
                if (result) {
                    const balance: HTMLElement | null = document.getElementById('balance');
                    if (balance) {
                        balance.innerText = '' ;
                        balance.innerText = String((result.balance)) ;
                    }

                }
            } catch (error) {
                console.log(error);
            }
    }


}