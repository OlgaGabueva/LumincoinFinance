import {Navigation} from "./navigation.js";
import {Auth} from "../tokens/auth.js";
import {CustomHttp} from "../tokens/custom-http.js";
import config from "../tokens/config.js";

export class Categories {
    constructor(page) {

        this.page = page;
        console.log (this.page);

        new Navigation(this.page);


        const that = this;
        this.EditElement = null;
        this.DeleteElement = null;
        this.arrayOfBoxes = [];

        this.getCategories();

    }


    async getCategories() {
        if (this.page === 'income') {
           try {
                const result = await CustomHttp.request(config.host + '/categories/income','GET' );
                if (result) {
                    this.arrayOfBoxes = result;
                    console.log(this.arrayOfBoxes);
                    this.printBoxes();
                    return;
                }
           } catch (error) {
            console.log(error);
           }
        }
        if (this.page === 'expense') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/expense','GET' );
                if (result) {
                    this.arrayOfBoxes = result;
                    console.log(this.arrayOfBoxes);
                    this.printBoxes();
                    return;
                }
            } catch (error) {
                console.log(error);
            }
        }
    }

    async createCategory(inputValue) {
        if (this.page === 'income') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/income','POST',
                    {
                        title: inputValue,
                    });
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/expense','POST',
                    {
                        title: inputValue,
                    });
            } catch (error) {
                console.log(error);
            }
        }
    }

    async getCategory (idElement) {
        if (this.page === 'income') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/income/'+ idElement,'GET');
                if (result) {
                    document.getElementById('edit-input').value = result.title;
                }
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/expense/'+ idElement,'GET');
                if (result) {
                    document.getElementById('edit-input').value = result.title;
                }
            } catch (error) {
                console.log(error);
            }
        }
    }

    async deleteCategory (DeleteElement) {
        if (this.page === 'income') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/income/'+ DeleteElement,'DELETE');
                if (result) {
                    console.log('delete income ok')
                }
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/expense/'+ DeleteElement,'DELETE');
                if (result) {
                    console.log('delete expense ok')
                }
            } catch (error) {
                console.log(error);
            }
        }
    }

    async putCategory (idElement,inputValue) {
        if (this.page === 'income') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/income/'+ idElement,'PUT',
                    {
                        title: inputValue,
                    });
            } catch (error) {
                console.log(error);
            }
        }
        if (this.page === 'expense') {
            try {
                const result = await CustomHttp.request(config.host + '/categories/expense/'+ idElement,'PUT',
                    {
                        title: inputValue,
                    });
            } catch (error) {
                console.log(error);
            }
        }
    }




    printBoxes() {

        this.rightPartBoxes = document.getElementById('rightPartBoxes');
        this.rightPartBoxes.innerHTML='';


        for (let i = 0; i < this.arrayOfBoxes.length; i++) {
            const itemElement = document.createElement('div');
            itemElement.className = 'right-part-box';

            const itemElementTitle = document.createElement('div');
            itemElementTitle.className = 'right-part-box-title RobotoMed';
            itemElementTitle.innerText = this.arrayOfBoxes[i].title;

            const itemElementButtonChange = document.createElement('button');
            itemElementButtonChange.className = 'btn d-inline-flex align-items-center rounded btn-primary border-0 py-2 editButtons';
            itemElementButtonChange.innerHTML = 'Редактировать';


            const itemElementButtonDelete = document.createElement('button');
            itemElementButtonDelete.className = 'btn d-inline-flex align-items-center rounded btn-primary border-0 py-2 red deleteButtons';
            itemElementButtonDelete.innerHTML = 'Удалить';

            itemElement.appendChild(itemElementTitle);
            itemElement.appendChild(itemElementButtonChange);
            itemElement.appendChild(itemElementButtonDelete);

            this.rightPartBoxes.appendChild(itemElement);

        }

        const plusElementBox = document.createElement('div');
        plusElementBox.className = 'right-part-box';

        const plusElementBoxIn = document.createElement('div');
        plusElementBoxIn.className = 'right-part-box-plus';

        const plusElementBoxButton = document.createElement('button');
        plusElementBoxButton.className = 'right-part-box-plus-button';
        plusElementBoxButton.setAttribute("id", "plusButton");

        const plusElementBoxImg = document.createElement('img');
        plusElementBoxImg.setAttribute("src", "../styles/static/images/plus.png");


        plusElementBoxButton.appendChild(plusElementBoxImg);
        plusElementBoxIn.appendChild(plusElementBoxButton);
        plusElementBox.appendChild(plusElementBoxIn);
        this.rightPartBoxes.appendChild(plusElementBox);

        this.buttonsLogic();
    }


    buttonsLogic() {

        this.buttonElement = document.getElementById('incomesButton');
        this.buttonElement.onclick = function () {
            location.href = '#/income';

         };

        this.buttonElement = document.getElementById('expensesButton');
        this.buttonElement.onclick = function () {
            location.href = '#/expense';

         };

        //кнопка Плюс

        this.buttonElement = document.getElementById('plusButton');
        this.buttonElement.onclick = function () {
            document.getElementById('rightPartMainBox').className = 'none';
            document.getElementById('createBox').className = 'grid';
            document.getElementById('create-input').value = '';
        }

        // кнопка Плюс - Отмена

        this.buttonElement = document.getElementById('breakCreateButton');
        this.buttonElement.onclick = function () {
            document.getElementById('createBox').className = 'none';
            document.getElementById('rightPartMainBox').className = 'grid';
        }

        // кнопка Плюс - Создать

        const that = this;
        this.buttonElement = document.getElementById('createButton');
        this.buttonElement.onclick = function () {
            const inputValue = document.getElementById('create-input').value;
            that.createCategory(inputValue);
            that.getCategories();
            document.getElementById('createBox').className = 'none';
            document.getElementById('rightPartMainBox').className = 'grid';
        }


        // кнопки Редактировать

        this.buttonElement  = document.getElementsByClassName('editButtons');
        for (let i = 0; i < this.buttonElement.length; i++) {
            this.buttonElement[i].onclick = function () {
                that.EditElement = i;
                document.getElementById('rightPartMainBox').className = 'none';
                document.getElementById('editBox').className = 'grid';
                const idEditElement =  that.arrayOfBoxes[that.EditElement].id;
                that.getCategory(idEditElement);
            }
        }

        //кнопка Редактировать - Отмена

        this.buttonElement = document.getElementById('breakEditButton');
        this.buttonElement.onclick = function () {
            that.EditElement = null;
            document.getElementById('editBox').className = 'none';
            document.getElementById('rightPartMainBox').className = 'grid';
        }


        //кнопка Редактировать - Сохранить

        this.buttonElement = document.getElementById('editButton');
        this.buttonElement.onclick = function () {
            const idEditElement =  that.arrayOfBoxes[that.EditElement].id;
            const inputValue = document.getElementById('edit-input').value;
            that.putCategory(idEditElement,inputValue);
            that.getCategories();
            document.getElementById('editBox').className = 'none';
            document.getElementById('rightPartMainBox').className = 'grid';
        }

        //кнопки popup Удалить

        this.buttonElement  = document.getElementsByClassName('deleteButtons');
        for (let i = 0; i < this.buttonElement.length; i++) {
            this.buttonElement[i].onclick = function () {
                that.DeleteElement = i;
                document.getElementById('popup').classList.remove('popup-close');
                document.getElementById('popup').classList.add('popup-open');
            }
        }

        // кнопка popup Удалить - Не удалять

        this.buttonElement = document.getElementById('popupButtonNonDelete');
        this.buttonElement.onclick = function () {
            that.DeleteElement = null;
            document.getElementById('popup').classList.remove('popup-open');
            document.getElementById('popup').classList.add('popup-close');
        }

        // кнопки  popup Удалить - Да, удалить

        this.buttonElement = document.getElementById('popupButtonDelete');
        this.buttonElement.onclick = function () {
            that.getCategories();
            const idDeleteElement = that.arrayOfBoxes[that.DeleteElement].id ;
            that.deleteCategory(idDeleteElement);
            that.getCategories();
            document.getElementById('popup').classList.remove('popup-open');
            document.getElementById('popup').classList.add('popup-close');
        }



    }










}