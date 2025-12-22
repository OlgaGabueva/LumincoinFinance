import {Navigation} from "./navigation";
import {CustomHttp} from "../tokens/custom-http";
import config from "../tokens/config";
import {BalanceType} from "../types/balance-response.type";
import {OperationResponseType} from "../types/operation-response.type";
import {ErrorResponseType} from "../types/error-response.type";
import {GetCategoryResponseType} from "../types/getcategory-response.type";
import * as constants from "node:constants";

export class Operations {

    private arrayOfOperations: OperationResponseType[] = [];
    private arrayOfCatageroiesExpence: GetCategoryResponseType[]= [];
    private arrayOfCatagoriesIncome: GetCategoryResponseType[]=[];

    private idEditElement: number | null = null;
    private operation: OperationResponseType | null = null ;
    private buttonElement: HTMLElement| HTMLCollection | null = null;
    private tableBody: HTMLElement| null=null;
    private EditElement: number | null = null;
    private selectElement: HTMLElement | null = null;
    private CategoryId: number| null = null;


    constructor() {

        new Navigation('');

        this.getOperations('today');
        this.buttonsLogic();
    }

    async getOperations(interval: string |undefined): Promise<void> {

        try {
            const result: OperationResponseType[] = await CustomHttp.request(config.host + '/operations?period=' + interval, 'GET');
            if (result) {
                if (interval === undefined ) {

                    const filterToday: HTMLElement | null = document.getElementById('filterToday');
                    if (filterToday) {
                        filterToday.classList.add('active');
                    }
                    const filterWeek: HTMLElement | null = document.getElementById('filterWeek');
                    if (filterWeek) {
                        filterWeek.classList.remove('active');
                    }
                    const filterMonth: HTMLElement | null = document.getElementById('filterMonth');
                    if (filterMonth) {
                        filterMonth.classList.remove('active');
                    }
                    const filterYear: HTMLElement | null = document.getElementById('filterYear');
                    if (filterYear) {
                        filterYear.classList.remove('active');
                    }
                    const filterAll: HTMLElement | null = document.getElementById('filterAll');
                    if (filterAll) {
                        filterAll.classList.remove('active');
                    }
                    const filterInterval: HTMLElement | null = document.getElementById('filterInterval');
                    if (filterInterval) {
                        filterInterval.classList.remove('active');
                    }


                }
                this.arrayOfOperations = result;
                console.log(this.arrayOfOperations);
                this.printTable();
                await this.getBalance();
            }
        } catch (error) {
            console.log(error);
        }
    }

    async deleteOperation(idEditElement: number): Promise<void> {
        try {
            const result : ErrorResponseType = await CustomHttp.request(config.host + '/operations/' + idEditElement, 'DELETE');
            if (result) {
                this.getOperations(undefined);
            }
        } catch (error) {
            console.log(error);
        }
    }


    async getOperation(idEditElement: number): Promise<void> {
        try {
            const result :OperationResponseType = await CustomHttp.request(config.host + '/operations/' + idEditElement, 'GET');
            if (result) {
                this.operation = result;
                console.log(this.operation);

                const rightPartMainBox: HTMLElement | null =  document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'none';
                }

                const editBox : HTMLElement|null = document.getElementById('editBox');
                if (editBox) {
                    editBox.className = 'grid';
                }



                if (this.operation.type === 'expense') {
                    const editType: HTMLElement|null = document.getElementById('editType');
                    if (editType) {
                        (editType as HTMLInputElement).value= 'Расход';
                    }
                    await this.getCategoriesExpense();
                    const editCategory : HTMLElement| null =  document.getElementById('editCategory');
                    if (editCategory) {
                        (editCategory as HTMLInputElement).value= this.operation.category;
                    }
                }
                if (this.operation.type === 'income') {
                    const editType: HTMLElement|null = document.getElementById('editType');
                    if (editType) {
                        (editType as HTMLInputElement).value = 'Доход';

                    }
                    await this.getCategoriesIncome();
                    const editCategory : HTMLElement| null =  document.getElementById('editCategory');
                    if (editCategory) {
                        (editCategory as HTMLInputElement).value = this.operation.category;

                    }
                }

                const editSum: HTMLElement | null =   document.getElementById('editSum');
                if (editSum) {

                    (editSum as HTMLInputElement).value = String(this.operation.amount);

                }
                const editDate : HTMLElement| null = document.getElementById('editDate');
                if ( editDate) {
                    (editDate as HTMLInputElement).value= this.operation.date;

                }
                const editComment : HTMLElement| null = document.getElementById('editComment');
                if ( editComment) {
                    (editComment as HTMLInputElement).value= this.operation.comment;

                }
                
            }
        } catch (error) {
            console.log(error);
        }
    }

    async getCategoriesIncome(): Promise<void> {
        try {
            const result: GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/income', 'GET');
            if (result) {
                const editCategory : HTMLElement | null = document.getElementById('editCategory');
                if (editCategory) {
                    editCategory.innerHTML = '';
                }
                const createCategory : HTMLElement| null = document.getElementById('createCategory');
                if (createCategory) {
                    createCategory.innerHTML = '';
                }

                this.arrayOfCatagoriesIncome = result;
                console.log(this.arrayOfCatagoriesIncome);

                for (let i: number = 0; i < this.arrayOfCatagoriesIncome.length; i++) {
                    let selectIncome: HTMLOptionElement;
                    selectIncome = document.createElement('option');
                    selectIncome.value = this.arrayOfCatagoriesIncome[i].title;
                    selectIncome.innerText = this.arrayOfCatagoriesIncome[i].title;
                    const editCategory: HTMLElement|null = document.getElementById('editCategory');
                    if (editCategory) {
                        editCategory.appendChild(selectIncome);
                    }


                    const selectIncome2: HTMLOptionElement = document.createElement('option');
                    selectIncome2.value = this.arrayOfCatagoriesIncome[i].title;
                    selectIncome2.innerText = this.arrayOfCatagoriesIncome[i].title;
                    const createCategory: HTMLElement|null = document.getElementById('createCategory');
                    if (createCategory) {
                        createCategory.appendChild(selectIncome2);
                    }

                }
            }
        } catch (error) {
            console.log(error);
        }
    }

     async getCategoriesExpense(): Promise<void> {
        try {
            const result: GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/expense', 'GET');
            if (result) {

                const editCategory : HTMLElement | null = document.getElementById('editCategory');
                if (editCategory) {
                    editCategory.innerHTML = '';
                }
                const createCategory : HTMLElement| null = document.getElementById('createCategory');
                if (createCategory) {
                    createCategory.innerHTML = '';
                }
                this.arrayOfCatageroiesExpence = result;
                console.log(this.arrayOfCatageroiesExpence);
                for (let i: number = 0; i < this.arrayOfCatageroiesExpence.length; i++) {
                    const selectExpense: HTMLOptionElement = document.createElement('option');
                    selectExpense.value = this.arrayOfCatageroiesExpence[i].title;
                    selectExpense.innerText = this.arrayOfCatageroiesExpence[i].title;
                    selectExpense.setAttribute( 'name', 'optionExpence');
                    const editCategory: HTMLElement|null = document.getElementById('editCategory');
                    if (editCategory) {
                        editCategory.appendChild(selectExpense);
                    }

                    const selectExpense2: HTMLOptionElement = document.createElement('option');
                    selectExpense2.value = this.arrayOfCatageroiesExpence[i].title;
                    selectExpense2.innerText = this.arrayOfCatageroiesExpence[i].title;
                    selectExpense2.setAttribute( 'name', 'optionExpence');
                    const createCategory: HTMLElement|null = document.getElementById('createCategory');
                    if (createCategory) {
                        createCategory.appendChild(selectExpense2);
                    }

                }
            }
        } catch (error) {
            console.log(error);
        }
    }

    async updateOperation(editId:number, editType:string, editCategory:string,
                          editSum:number, editDate:string, editComment:string): Promise<void> {

        if (editType === 'expense') {
            try {
                const result : GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/expense', 'GET');
                if (result) {
                    for (let i:number = 0; i < result.length; i++) {

                        if (result[i].title === editCategory) {
                           this.CategoryId =  result[i].id;
                       }
                    }
                }
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const result: GetCategoryResponseType[]  = await CustomHttp.request(config.host + '/categories/income', 'GET');
                if (result) {
                    for (let i:number = 0; i < result.length; i++) {
                        if (result[i].title === editCategory) {
                            this.CategoryId =  result[i].id;
                        }
                    }
                }
            } catch (error) {
                console.log(error);
            }
        }

        try {
            await CustomHttp.request(config.host + '/operations/' + editId,'PUT',
                {
                    type: editType,
                    amount: editSum,
                    date: editDate,
                    comment: editComment,
                    category_id: this.CategoryId,

                });
        } catch (error) {
            console.log(error);
            return;
        }

        const editBox: HTMLElement | null = document.getElementById('editBox');
        if (editBox) {
            editBox.className = 'none';
        }
        const rightPartMainBox: HTMLElement | null = document.getElementById('rightPartMainBox');
        if (rightPartMainBox) {
            rightPartMainBox.className = 'grid';
        }

        this.getOperations(undefined);

    }

    async createOperation( createType:string, createCategory:string, createSum:number,
                           createDate:string, createComment:string): Promise<void> {

        if (createType === 'expense') {
            try {
                const result: GetCategoryResponseType[] = await CustomHttp.request(config.host + '/categories/expense', 'GET');
                if (result) {
                    for (let i = 0; i < result.length; i++) {
                        if (result[i].title === createCategory) {
                           this.CategoryId =  result[i].id;
                       }
                    }
                }
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const result = await CustomHttp.request(config.host + '/categories/income', 'GET');
                if (result) {
                    for (let i = 0; i < result.length; i++) {
                        if (result[i].title === createCategory) {
                            this.CategoryId =  result[i].id;
                        }
                    }
                }
            } catch (error) {
                console.log(error);
            }
        }

        try {
            await CustomHttp.request(config.host + '/operations','POST',
                {
                    type: createType,
                    amount: createSum,
                    date: createDate,
                    comment: createComment,
                    category_id: this.CategoryId,

                });
        } catch (error) {
            console.log(error);
            return;
        }

        const createBox: HTMLElement | null = document.getElementById('createBox');
        if (createBox) {
            createBox.className = 'none';
        }
        const rightPartMainBox: HTMLElement | null = document.getElementById('rightPartMainBox');
        if (rightPartMainBox) {
            rightPartMainBox.className = 'grid';
        }
        this.getOperations(undefined);

    }

    async getBalance(): Promise<void> {

        try {
            const result : BalanceType = await CustomHttp.request(config.host + '/balance','GET' );
            if (result) {
                const balance: HTMLElement | null = document.getElementById('balance');
                if (balance) {
                    balance.innerText = '' ;
                    balance.innerText = String(result.balance) ;
                    console.log('Баланс:'+ result.balance);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }


    printTable() {

        this.tableBody = document.getElementById('table-body');
        if (this.tableBody) {
            this.tableBody.innerHTML = '';
            for (let i: number = 0; i < this.arrayOfOperations.length; i++) {

                const index: number = i + 1;

                const tableLine: HTMLElement = document.createElement('tr');

                const tableNumber: HTMLElement = document.createElement('td');
                tableNumber.innerText = index.toString();

                const tableType: HTMLElement = document.createElement('td');
                const innerText: string = this.arrayOfOperations[i].type;
                if (innerText === 'expense') {
                    tableType.setAttribute("style", "color:red");
                    tableType.innerText = 'Расход';
                } else {
                    tableType.setAttribute("style", "color:#198754");
                    tableType.innerText = 'Доход';
                }


                const tableCategory: HTMLElement = document.createElement('td');
                tableCategory.innerText = this.arrayOfOperations[i].category;

                const tableSum: HTMLElement = document.createElement('td');
                tableSum.innerText = this.arrayOfOperations[i].amount.toString() + ' $';

                const tableDate: HTMLElement = document.createElement('td');
                let dateOfOperation: Date = new Date(this.arrayOfOperations[i].date);
                let dd: string = String(dateOfOperation.getDate()).padStart(2, '0');
                let mm: string = String(dateOfOperation.getMonth() + 1).padStart(2, '0'); //January is 0!
                let yyyy: string = String (dateOfOperation.getFullYear());
                let dateOfOperationFormated: string = dd + '.'+ mm + '.' + yyyy;
                tableDate.innerText = dateOfOperationFormated;



                const tableComment: HTMLElement = document.createElement('td');
                tableComment.innerText = this.arrayOfOperations[i].comment;

                const tableEditButtonSpace: HTMLElement = document.createElement('td');
                const tableEditButton: HTMLElement = document.createElement('button');
                tableEditButton.className = 'table-edit-button';
                const tableEditImg: HTMLImageElement = document.createElement('img');
                tableEditImg.setAttribute("src", "../styles/static/images/edit.png");


                const tableDeleteButtonSpace: HTMLElement = document.createElement('td');
                const tableDeleteButton: HTMLButtonElement = document.createElement('button');
                tableDeleteButton.className = 'table-delete-button';
                const tableDeleteImg: HTMLImageElement = document.createElement('img');
                tableDeleteImg.setAttribute("src", "../styles/static/images/trash.png");


                tableLine.appendChild(tableNumber);
                tableLine.appendChild(tableType);
                tableLine.appendChild(tableCategory);
                tableLine.appendChild(tableSum);
                tableLine.appendChild(tableDate);
                tableLine.appendChild(tableComment);

                tableLine.appendChild(tableEditButtonSpace);
                tableEditButtonSpace.appendChild(tableEditButton);
                tableEditButton.appendChild(tableEditImg);

                tableLine.appendChild(tableDeleteButtonSpace);
                tableDeleteButtonSpace.appendChild(tableDeleteButton);
                tableDeleteButton.appendChild(tableDeleteImg);

                this.tableBody.appendChild(tableLine);
            }
        }
        this.buttonsLogic();
    }

    buttonsLogic(): void {
        const that: this = this;

        this.buttonElement = document.getElementById('filterToday');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.add('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }


                let today: Date = new Date();
                console.log('Computer date:',today);
                let dd: string = String(today.getDate()).padStart(2, '0');
                let mm: string = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
                let yyyy: string = String (today.getFullYear());
                let todayString: string = yyyy + '-'+ mm + '-' + dd;
                console.log(todayString);

                that.getOperations('interval&dateFrom=' + todayString + '&dateTo=' + todayString);
            }
        }


        this.buttonElement = document.getElementById('filterWeek');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.add('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.getOperations('week');
            }
        }


        this.buttonElement = document.getElementById('filterMonth');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.add('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.getOperations('month');
            }

        }

        this.buttonElement = document.getElementById('filterYear');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.add('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.getOperations('year');
            }
        }


        this.buttonElement = document.getElementById('filterAll');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.add('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.getOperations('all');
            }
        }


        this.buttonElement = document.getElementById('filterInterval');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday : HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek : HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth : HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear : HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll : HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.add('active');
                }

                const IntervalDate1 : HTMLElement|null = document.getElementById('IntervalDate1');
                const IntervalDate2 : HTMLElement|null = document.getElementById('IntervalDate2');

                if (IntervalDate1) {
                    if (IntervalDate2) {
                        let dateFrom: string = (IntervalDate1 as HTMLInputElement).value;
                        let dateTo: string = (IntervalDate2 as HTMLInputElement).value;

                        if ((dateFrom && dateTo) === '') {
                            alert('Необходимо корректно ввести даты!')
                        }
                        that.getOperations('interval&dateFrom=' +dateFrom+ '&dateTo=' +dateTo);
                    }
                }

            }
        }



        this.buttonElement = document.getElementsByClassName('table-edit-button');
        for (let i:number = 0; i < this.buttonElement.length; i++) {

            (this.buttonElement[i] as HTMLButtonElement).onclick = function () {
                that.EditElement = i;
                const idEditElement: number = that.arrayOfOperations[that.EditElement].id;
                that.getOperation(idEditElement);
            }
        }

        this.selectElement = document.getElementById('editType');
        if ( this.selectElement ) {
            this.selectElement.onchange= function () {

                if ((document.getElementById('editType') as HTMLInputElement)?.value === 'Расход' ) {
                    that.getCategoriesExpense();
                } else {
                    that.getCategoriesIncome();
                }
            }
        }


        this.selectElement = document.getElementById('createType');
        if ( this.selectElement ) {
            this.selectElement.onchange= function () {

                if ((document.getElementById('createType') as HTMLInputElement)?.value === 'Расход' )  {
                    that.getCategoriesExpense();
                } else {
                    that.getCategoriesIncome();
                }
            }
        }



        this.buttonElement = document.getElementsByClassName('table-delete-button');
        for (let i = 0; i < this.buttonElement.length; i++) {
            (this.buttonElement[i] as HTMLElement).onclick = function () {
                that.EditElement = i;
                that.idEditElement = that.arrayOfOperations[that.EditElement].id;
                const popup : HTMLElement|null = document.getElementById('popup');
                if (popup) {
                    popup.classList.remove('popup-close');
                }

            }
        }

        this.buttonElement = document.getElementById('popupNo');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const popup : HTMLElement|null = document.getElementById('popup');
                if (popup) {
                    popup.classList.add('popup-close');
                }
            }
        }


        this.buttonElement = document.getElementById('popupYes');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                that.deleteOperation(that.idEditElement as number);
                const popup : HTMLElement|null = document.getElementById('popup');
                if (popup) {
                    popup.classList.add('popup-close');
                }

            }
        }



        this.buttonElement = document.getElementById('buttonEditClose');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const editBox : HTMLElement|null = document.getElementById('editBox');
                if (editBox) {
                    editBox.className = 'none';
                }
                const rightPartMainBox : HTMLElement|null = document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'grid';
                }

            }
        }


        this.buttonElement = document.getElementById('buttonEditSave');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {

                console.log(that.operation);

                let editId: number = (that.operation as OperationResponseType).id;
                const editType: string = (document.getElementById('editType') as HTMLInputElement).value;
                const editCategory: string = (document.getElementById('editCategory') as HTMLInputElement).value;
                const editSum: string = (document.getElementById('editSum') as HTMLInputElement).value;
                const editDate : string = (document.getElementById('editDate') as HTMLInputElement).value;
                const editComment : string = (document.getElementById('editComment') as HTMLInputElement).value;

                console.log(editType);
                console.log(editCategory);
                console.log(editSum);
                console.log(editDate);
                console.log(editComment);

                if (editType) {
                    if (editCategory) {
                        if (editSum) {
                            if (editDate) {
                                if (editComment) {
                                    let editTypeOperation : string = '';
                                    let editSumOperation: number = Number(editSum);
                                    (editType ===  'Расход')? ( editTypeOperation = 'expense') : (editTypeOperation = 'income');
                                    that.updateOperation(editId, editTypeOperation, editCategory, editSumOperation, editDate, editComment);
                                }
                            }
                        }
                    }
                }
            }
        }



        this.buttonElement = document.getElementById('createIncome');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const rightPartMainBox : HTMLElement|null = document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'none';
                }
                const createBox : HTMLElement|null = document.getElementById('createBox');
                if (createBox) {
                    createBox.className = 'grid';
                }
                const form : HTMLElement | null = document.getElementById('form');
                if (form) {
                    (form as HTMLFormElement).reset();
                }
                const createType : HTMLElement|null = document.getElementById('createType');
                if (createType) {
                    (createType as HTMLInputElement).value = 'Доход';
                    console.log(createType);
                }

                that.getCategoriesIncome();

            }
        }

        this.buttonElement = document.getElementById('createExpense');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {

                const rightPartMainBox : HTMLElement|null = document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'none';
                }
                const createBox : HTMLElement|null = document.getElementById('createBox');
                if (createBox) {
                    createBox.className = 'grid';
                }
                const form : HTMLElement | null = document.getElementById('form');
                if (form) {
                    (form as HTMLFormElement).reset();
                }
                const createType : HTMLElement|null = document.getElementById('createType');
                if (createType) {
                    (createType as HTMLInputElement).value = 'Расход';
                    console.log(createType);
                }

                that.getCategoriesExpense();
            }
        }



        this.buttonElement = document.getElementById('buttonCreateSave');
        if (this.buttonElement) {
            this.buttonElement.onclick = function (): void {
                const createType : HTMLElement|null = document.getElementById('createType');
                const createCategory: HTMLElement|null = document.getElementById('createCategory');
                if (createType) {
                    if (createCategory) {
                        let createTypeOperation:string = (createType as HTMLInputElement).value;
                        let createCategoryOperation : string = (createCategory as HTMLInputElement).value;


                        if (createCategoryOperation === '') {
                            alert('Сначала необходимо создать категорию дохода/расхода на вкладке Категории !');
                        } else {
                            const createSum: HTMLElement|null = document.getElementById('createSum');
                            const createDate: HTMLElement|null = document.getElementById('createDate');
                            const createComment: HTMLElement|null = document.getElementById('createComment');
                             if (createSum) {
                                 if (createDate) {
                                     if (createComment){
                                         let createSumOperation:number = Number((createSum as HTMLInputElement).value);
                                         let createDateOperation: string = (createDate as HTMLInputElement).value;
                                         let createCommentOperation : string = (createComment as HTMLInputElement).value;

                                         (createTypeOperation ===  'Расход')? (createTypeOperation = 'expense') : (createTypeOperation = 'income');
                                         that.createOperation( createTypeOperation, createCategoryOperation, createSumOperation, createDateOperation, createCommentOperation);
                                     }
                                 }
                             }


                        }
                    }
                }


            }
        }


        this.buttonElement = document.getElementById('buttonCreateClose');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const createBox:HTMLElement| null = document.getElementById('createBox');
                if (createBox) {
                    createBox.className = 'none';
                }
                const rightPartMainBox : HTMLElement | null = document.getElementById('rightPartMainBox');
                if (rightPartMainBox) {
                    rightPartMainBox.className = 'grid';
                }
            }
        }

    }
}


