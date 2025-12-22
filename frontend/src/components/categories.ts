import {Navigation} from "./navigation";
import {CustomHttp} from "../tokens/custom-http";
import config from "../tokens/config";
import {ErrorResponseType} from "../types/error-response.type";
import {GetCategoryResponseType} from "../types/getcategory-response.type";

export class Categories {


    public page: string;
    private EditElement: number|  null = null;
    private DeleteElement: number | null = null;
    private arrayOfBoxes:  GetCategoryResponseType[] | null;
    private rightPartBoxes: HTMLElement | null = null;
    private buttonElement: HTMLElement | HTMLCollection | null = null;


    constructor(page:string) {

        this.page = page;
        console.log (this.page);

        new Navigation(this.page)
        this.arrayOfBoxes = [];
        this.getCategories();

    }


     private async getCategories(): Promise<void> {
        if (this.page === 'income') {
           try {
                const result : GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/income','GET' );
                if (result) {
                    this.arrayOfBoxes = result;
                    console.log(this.arrayOfBoxes);
                    this.printBoxes();
                    return;
                }
           } catch (error) {
            console.log(error);
            return;
           }
        }
        if (this.page === 'expense') {
            try {
                const result : GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/expense','GET' );
                if (result) {
                    this.arrayOfBoxes = result;
                    console.log(this.arrayOfBoxes);
                    this.printBoxes();
                    return;
                }
            } catch (error) {
                console.log(error);
                return;
            }
        }
    }

    private async createCategory(inputValue:string): Promise<void> {
        if (this.page === 'income') {
            try {
                const result: ErrorResponseType = await CustomHttp.request(config.host + '/categories/income','POST',
                    {
                        title: inputValue,
                    });
                if ( result.error) {
                    console.log(result.message);
                }
            } catch (error) {
                console.log();
                return;
            }
        }
        if (this.page === 'expense') {
            try {
                const result: ErrorResponseType = await CustomHttp.request(config.host + '/categories/expense','POST',
                    {
                        title: inputValue,
                    });
                if ( result.error) {
                    console.log(result.message);
                }
            } catch (error) {
                console.log(error);
                return;
            }
        }
    }

    private async getCategory (idElement:number): Promise<void> {
        if (this.page === 'income') {
            try {
                const result: GetCategoryResponseType | ErrorResponseType  = await CustomHttp.request(config.host + '/categories/income/'+ idElement,'GET');
                if ( (result as GetCategoryResponseType) ) {
                    const editInput: HTMLElement| null = document.getElementById('edit-input');
                    if (editInput) {
                        editInput.innerText = (result as GetCategoryResponseType).title;
                    }
                }
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result:  GetCategoryResponseType | ErrorResponseType  = await CustomHttp.request(config.host + '/categories/expense/'+ idElement,'GET');
                if ( (result as GetCategoryResponseType)) {
                    const editInput: HTMLElement| null = document.getElementById('edit-input');
                    if (editInput) {
                        editInput.innerText = (result as GetCategoryResponseType).title;
                    }
                }
            } catch (error) {
                console.log(error);
            }


        }
    }

    private async deleteCategory (DeleteElement:number) : Promise<void> {
        if (this.page === 'income') {
            try {
                const result: ErrorResponseType = await CustomHttp.request(config.host + '/categories/income/'+ DeleteElement,'DELETE');
                if (!(result.error)) {
                    console.log('delete income ok')
                }
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result : ErrorResponseType = await CustomHttp.request(config.host + '/categories/expense/'+ DeleteElement,'DELETE');
                if (!(result.error)) {
                    console.log('delete expense ok')
                }
            } catch (error) {
                console.log(error);
            }
        }
    }

    private async putCategory (idElement: number,inputValue: string): Promise<void> {
        if (this.page === 'income') {
            try {
                const result : ErrorResponseType = await CustomHttp.request(config.host + '/categories/income/'+ idElement,'PUT',
                    {
                        title: inputValue,
                    });
                if (result.error) {
                    console.log(result.message)
                }
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result:ErrorResponseType = await CustomHttp.request(config.host + '/categories/expense/'+ idElement,'PUT',
                    {
                        title: inputValue,
                    });
                if (result.error) {
                    console.log(result.message)
                }
            } catch (error) {
                console.log(error);
            }
        }
    }




    private printBoxes():void {


        this.rightPartBoxes = document.getElementById('rightPartBoxes');
        if (this.rightPartBoxes) {
            this.rightPartBoxes.innerHTML = '';
        }


        for (let i:number = 0; !(this.arrayOfBoxes) || i < this.arrayOfBoxes.length; i++) {
            const itemElement:HTMLDivElement = document.createElement('div');
            itemElement.className = 'right-part-box';

            const itemElementTitle: HTMLDivElement = document.createElement('div');
            itemElementTitle.className = 'right-part-box-title RobotoMed';
            if (this.arrayOfBoxes) {
                itemElementTitle.innerText = this.arrayOfBoxes[i].title;
            }

            const itemElementButtonChange: HTMLButtonElement = document.createElement('button');
            itemElementButtonChange.className = 'btn d-inline-flex align-items-center rounded btn-primary border-0 py-2 editButtons';
            itemElementButtonChange.innerHTML = 'Редактировать';


            const itemElementButtonDelete: HTMLButtonElement = document.createElement('button');
            itemElementButtonDelete.className = 'btn d-inline-flex align-items-center rounded btn-primary border-0 py-2 red deleteButtons';
            itemElementButtonDelete.innerHTML = 'Удалить';

            itemElement.appendChild(itemElementTitle);
            itemElement.appendChild(itemElementButtonChange);
            itemElement.appendChild(itemElementButtonDelete);

            if (this.rightPartBoxes) {
                this.rightPartBoxes.appendChild(itemElement);
            }

        }

        const plusElementBox:HTMLDivElement = document.createElement('div');
        plusElementBox.className = 'right-part-box';

        const plusElementBoxIn: HTMLDivElement = document.createElement('div');
        plusElementBoxIn.className = 'right-part-box-plus';

        const plusElementBoxButton:HTMLButtonElement = document.createElement('button');
        plusElementBoxButton.className = 'right-part-box-plus-button';
        plusElementBoxButton.setAttribute("id", "plusButton");

        const plusElementBoxImg:HTMLImageElement = document.createElement('img');
        plusElementBoxImg.setAttribute("src", "../styles/static/images/plus.png");


        plusElementBoxButton.appendChild(plusElementBoxImg);
        plusElementBoxIn.appendChild(plusElementBoxButton);
        plusElementBox.appendChild(plusElementBoxIn);
        if (this.rightPartBoxes) {
            this.rightPartBoxes.appendChild(plusElementBox);
        }

        this.buttonsLogic();
    }


    private buttonsLogic(): void {

        this.buttonElement = document.getElementById('incomesButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                location.href = '#/income';
            };
        }

        this.buttonElement = document.getElementById('expensesButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                location.href = '#/expense';
            };
        }

        //кнопка Плюс

        this.buttonElement = document.getElementById('plusButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const rightPartMainBox: HTMLElement| null =  document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'none';
                }
                const createBox : HTMLElement| null =  document.getElementById('createBox');
                if (createBox) {
                    createBox.className = 'grid';
                }
                const createInput : HTMLElement| null =  document.getElementById('create-input');
                if (createInput) {
                    createInput.innerText = '';
                }
            }
        }

        // кнопка Плюс - Отмена

        this.buttonElement = document.getElementById('breakCreateButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const createBox : HTMLElement| null =  document.getElementById('createBox');
                if (createBox) {
                    createBox.className = 'none';
                }
                const rightPartMainBox: HTMLElement| null =  document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'grid';
                }
            }
        }


        // кнопка Плюс - Создать

        const that: this = this;
        this.buttonElement = document.getElementById('createButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const createInput : HTMLElement| null =  document.getElementById('create-input');
                console.log(createInput);
                if (createInput) {
                    const inputValue : string = (createInput as HTMLInputElement).value;
                    console.log('значение поля',inputValue);
                    that.createCategory(inputValue);
                    that.getCategories();
                    const createBox: HTMLElement|null = document.getElementById('createBox');
                    if (createBox) {
                        createBox.className = 'none';
                    }

                    const rightPartMainBox: HTMLElement| null =  document.getElementById('rightPartMainBox');
                    if (rightPartMainBox) {
                        rightPartMainBox.className = 'grid';
                    }
                }
            }
        }



        // кнопки Редактировать

        this.buttonElement  = document.getElementsByClassName('editButtons');
        for (let i:number = 0; i < this.buttonElement.length; i++) {
            (this.buttonElement[i] as HTMLElement).onclick = function () {
                that.EditElement = i;
                const rightPartMainBox: HTMLElement | null =  document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'none';
                }
                const editBox : HTMLElement|null =  document.getElementById('editBox');
                if (editBox) {
                    editBox.className = 'grid';
                }

                if (that.arrayOfBoxes) {
                    const idEditElement: number | null = that.arrayOfBoxes[that.EditElement].id;
                    that.getCategory(idEditElement);
                }

            }
        }

        //кнопка Редактировать - Отмена

        this.buttonElement = document.getElementById('breakEditButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                that.EditElement = null;
                const editBox : HTMLElement | null =  document.getElementById('editBox');
                if (editBox) {
                    editBox.className = 'none';
                }
                const rightPartMainBox: HTMLElement | null =  document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'grid';
                }
            }
        }



        //кнопка Редактировать - Сохранить

        this.buttonElement = document.getElementById('editButton');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                if (that.arrayOfBoxes) {
                    const idEditElement: number = that.arrayOfBoxes[that.EditElement as number].id;

                    const editInput : HTMLElement| null =  document.getElementById('edit-input');
                    if (editInput) {
                        const inputValue: string = (editInput as HTMLInputElement).value;
                        that.putCategory(idEditElement,inputValue);
                        that.getCategories();

                        const editBox : HTMLElement | null =  document.getElementById('editBox');
                        if (editBox) {
                            editBox.className = 'none';
                        }
                        const rightPartMainBox: HTMLElement | null =  document.getElementById('rightPartMainBox');
                        if (rightPartMainBox) {
                            rightPartMainBox.className = 'grid';
                        }
                    }
                }
            }
        }


        //кнопки popup Удалить

        this.buttonElement  = document.getElementsByClassName('deleteButtons');
        for (let i: number = 0; i < this.buttonElement.length; i++) {
            (this.buttonElement[i] as HTMLElement).onclick = function () {
                that.DeleteElement = i;
                const popup: HTMLElement | null =  document.getElementById('popup');
                if (popup) {
                    popup.classList.remove('popup-close');
                    popup.classList.add('popup-open');
                }
            }
        }

        // кнопка popup Удалить - Не удалять

        this.buttonElement = document.getElementById('popupButtonNonDelete');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                that.DeleteElement = null;
                const popup: HTMLElement | null =  document.getElementById('popup');
                if (popup) {
                    popup.classList.remove('popup-open');
                    popup.classList.add('popup-close');
                }
            }
        }


        // кнопки  popup Удалить - Да, удалить

        this.buttonElement = document.getElementById('popupButtonDelete');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                that.getCategories();
                if (that.arrayOfBoxes) {
                    const idDeleteElement: number = that.arrayOfBoxes[that.DeleteElement as number].id;
                    that.deleteCategory(idDeleteElement);
                    that.getCategories();
                    const popup: HTMLElement | null =  document.getElementById('popup');
                    if (popup) {
                        popup.classList.remove('popup-open');
                        popup.classList.add('popup-close');
                    }
                }
            }
        }


    }

}