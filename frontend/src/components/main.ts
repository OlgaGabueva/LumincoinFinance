import {Navigation} from "./navigation";
import {CustomHttp} from "../tokens/custom-http";
import config from "../tokens/config";

import {Chart} from "chart.js/auto";
import {OperationResponseType} from "../types/operation-response.type";



export class Main {

    private arrayOfOperations: OperationResponseType[] = [];
    private arrayOfExpense: OperationResponseType[] = [];
    private arrayOfIncome: OperationResponseType[] =[];
    private arrayOfIncomeSorted:  {category: string, amount:number}[] =[];
    private arrayOfExpenseSorted: {category: string, amount:number}[] =[];
    private myChart1 : any;
    private myChart2 : any;
    private buttonElement: HTMLElement|null = null;


    constructor() {

        new Navigation('');
        
        this.getOperations('today');
        this.buttonsLogic();

    }

    async getOperations(interval:string) {
        this.arrayOfOperations = [];
        try {
            const result: OperationResponseType[] = await CustomHttp.request(config.host + '/operations?period=' + interval, 'GET');
            if (result) {
                this.arrayOfOperations = result;
                this.prepareData();
            }
        } catch (error) {
            console.log(error);
        }
    }


    prepareData() {

        this.arrayOfExpense = [];
        this.arrayOfIncome = [];
        this.arrayOfIncomeSorted = [];
        this.arrayOfExpenseSorted = [];

        for (let i:number = 0; i < this.arrayOfOperations.length; i++) {
            (this.arrayOfOperations[i].type === 'expense') ? this.arrayOfExpense.push(this.arrayOfOperations[i]) : this.arrayOfIncome.push(this.arrayOfOperations[i])

        }

        if (this.arrayOfIncome.length > 0 ) {
            this.arrayOfIncomeSorted = [
                {
                    category: this.arrayOfIncome[0].category,
                    amount: this.arrayOfIncome[0].amount,
                }
            ];
            for (let i: number = 1; i < this.arrayOfIncome.length; i++) {
                let flag:boolean = false;
                for (let j:number = 0; j < this.arrayOfIncomeSorted.length; j++) {
                    if (this.arrayOfIncomeSorted[j].category === this.arrayOfIncome[i].category) {
                        this.arrayOfIncomeSorted[j].amount = this.arrayOfIncomeSorted[j].amount + this.arrayOfIncome[i].amount;
                        flag = true;
                    }
                }
                if (!flag) {
                    this.arrayOfIncomeSorted.push(
                        {
                            category: this.arrayOfIncome[i].category,
                            amount: this.arrayOfIncome[i].amount,
                        }
                    );
                }
            }

        }

       if  (this.arrayOfExpense.length > 0  ) {
           this.arrayOfExpenseSorted = [
               {
                   category: this.arrayOfExpense[0].category,
                   amount: this.arrayOfExpense[0].amount,
               }
           ];
           for (let i:number = 1; i < this.arrayOfExpense.length; i++) {
               let flag:boolean = false;
               for (let j: number = 0; j < this.arrayOfExpenseSorted.length; j++) {
                   if (this.arrayOfExpenseSorted[j].category === this.arrayOfExpense[i].category) {
                       this.arrayOfExpenseSorted[j].amount = this.arrayOfExpenseSorted[j].amount + this.arrayOfExpense[i].amount;
                       flag = true;
                   }
               }
               if (!flag) {
                   this.arrayOfExpenseSorted.push(
                       {
                           category: this.arrayOfExpense[i].category,
                           amount: this.arrayOfExpense[i].amount,
                       }
                   );
               }
           }
       }

        let place1: HTMLElement | null = document.getElementById('myChart1');
        let place2: HTMLElement | null = document.getElementById('myChart2');
        if (place1) {
            if (place2) {
                this.printDiagram(this.arrayOfIncomeSorted, place1,1);
                this.printDiagram(this.arrayOfExpenseSorted, place2,2);
            }
        }
        
    }

    getRandomColor() {
        let letters: string = '0123456789ABCDEF';
        let color: string = '#';
        for (let i:number = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }


    printDiagram(array : {category: string, amount:number}[], place: any, idChart: number): void {

        let diagramLabels: string[] = [];
        let diagramData: number[] = [];
        let diagramColors: string[] = [];

        for (let i: number = 0; i < array.length; i++) {
            diagramLabels.push(array[i].category);
            diagramData.push(array[i].amount);
            let color: string = this.getRandomColor();
            diagramColors.push(color);
        }

        const data:any = {
            labels: diagramLabels,
            datasets: [
                {
                    data: diagramData,
                    backgroundColor: diagramColors,
                    hoverOffset: 4
                }
            ]
        };

        if (idChart === 1) {
            this.myChart1 = new Chart(
                place,
                {
                    type: 'pie',
                    data: data,
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: 'top',
                            }
                        }
                    },
                }
            );
        } else {
            this.myChart2 = new Chart(
                place,
                {
                    type: 'pie',
                    data: data,
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: 'top',
                            }
                        }
                    },
                }
            );

        }

    }


    buttonsLogic(): void {
        const that:this = this;

        this.buttonElement = document.getElementById('filterToday');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday :HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.add('active');
                }
                const filterWeek :HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth :HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear :HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll:HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval :HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.myChart1.destroy();
                that.myChart2.destroy();

                let today: string |Date = new Date();
                let dd:string = String(today.getDate()).padStart(2, '0');
                let mm: string = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
                let yyyy: number = today.getFullYear();
                today = yyyy + '-' + mm + '-' + dd;
                console.log(today);

                that.getOperations('interval&dateFrom=' + today + '&dateTo=' + today);
            }
        }


        this.buttonElement = document.getElementById('filterWeek');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday :HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek :HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.add('active');
                }
                const filterMonth :HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.remove('active');
                }
                const filterYear :HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll:HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval :HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.myChart1.destroy();
                that.myChart2.destroy();

                that.getOperations('week');
            }
        }


        this.buttonElement = document.getElementById('filterMonth');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {

                const filterToday :HTMLElement|null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
                }
                const filterWeek :HTMLElement|null = document.getElementById('filterWeek');
                if (filterWeek) {
                    filterWeek.classList.remove('active');
                }
                const filterMonth :HTMLElement|null = document.getElementById('filterMonth');
                if (filterMonth) {
                    filterMonth.classList.add('active');
                }
                const filterYear :HTMLElement|null = document.getElementById('filterYear');
                if (filterYear) {
                    filterYear.classList.remove('active');
                }
                const filterAll:HTMLElement|null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval :HTMLElement|null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.myChart1.destroy();
                that.myChart2.destroy();

                that.getOperations('month');
            }
        }

        this.buttonElement = document.getElementById('filterYear');
        if (this.buttonElement) {
            this.buttonElement.onclick = function () {
                const filterToday: HTMLElement | null = document.getElementById('filterToday');
                if (filterToday) {
                    filterToday.classList.remove('active');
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
                    filterYear.classList.add('active');
                }
                const filterAll: HTMLElement | null = document.getElementById('filterAll');
                if (filterAll) {
                    filterAll.classList.remove('active');
                }
                const filterInterval: HTMLElement | null = document.getElementById('filterInterval');
                if (filterInterval) {
                    filterInterval.classList.remove('active');
                }

                that.myChart1.destroy();
                that.myChart2.destroy();

                that.getOperations('year');
            }


            this.buttonElement = document.getElementById('filterAll');
            if (this.buttonElement) {
                this.buttonElement.onclick = function () {
                    const filterToday: HTMLElement | null = document.getElementById('filterToday');
                    if (filterToday) {
                        filterToday.classList.remove('active');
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
                        filterAll.classList.add('active');
                    }
                    const filterInterval: HTMLElement | null = document.getElementById('filterInterval');
                    if (filterInterval) {
                        filterInterval.classList.remove('active');
                    }

                    that.myChart1.destroy();
                    that.myChart2.destroy();

                    that.getOperations('all');
                }
            }


            this.buttonElement = document.getElementById('filterInterval');
            if (this.buttonElement) {
                this.buttonElement.onclick = function () {

                    const filterToday: HTMLElement | null = document.getElementById('filterToday');
                    if (filterToday) {
                        filterToday.classList.remove('active');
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
                        filterInterval.classList.add('active');
                    }
                    that.myChart1.destroy();
                    that.myChart2.destroy();

                    const IntervalDate1: HTMLElement | null = document.getElementById('IntervalDate1');
                    const IntervalDate2: HTMLElement | null = document.getElementById('IntervalDate2');
                    if (IntervalDate1) {
                        if (IntervalDate2) {
                            let dateFrom: string = (IntervalDate1 as HTMLInputElement).value;
                            let dateTo: string = (IntervalDate2 as HTMLInputElement).value;

                            if ((dateFrom && dateTo) === '') {
                                alert('Необходимо корректно ввести даты!')
                            }

                            that.getOperations('interval&dateFrom=' + dateFrom + '&dateTo=' + dateTo);
                        }

                    }
                }


            }

        }


    }

}