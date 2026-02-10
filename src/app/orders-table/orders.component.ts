import {Component, OnInit} from '@angular/core';
import {Order} from './order';
import {TableColumn} from '../table/TableColumn';
import {CurrencyPipe, DecimalPipe, PercentPipe} from '@angular/common';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss'],
  providers: [CurrencyPipe, DecimalPipe, PercentPipe]
})
export class OrdersComponent implements OnInit {
  orders: Order[];
  ordersTableColumns: TableColumn<Order>[];

  constructor(private currencyPipe: CurrencyPipe,
              private decimalPipe: DecimalPipe,
              private percentPipe: PercentPipe) {
  }

  ngOnInit(): void {
    this.initializeColumns();
    this.orders = this.getOrders();
  }

  removeOrder(order: Order) {
    this.orders = this.orders.filter(item => item.id !== order.id);
  }

  initializeColumns(): void {
    this.ordersTableColumns = [
      {
        key: 'description',
        label: 'book name',
        align: 'left',
        sortable: true
      },
      {
        key: 'amount',
        label: 'ordered amount',
        align: 'right',
        sortable: true,
        cell: (row: Order) => this.decimalPipe.transform(row.amount, '.1'),
        sortKey: (row: Order) => row.amount
      },
      {
        key: 'price',
        label: 'book price',
        align: 'right',
        sortable: true,
        cell: (row: Order) => this.currencyPipe.transform(row.price),
        sortKey: (row: Order) => row.price
      },
      {
        key: 'discount',
        label: 'book discount',
        align: 'right',
        sortable: true,
        cell: (row: Order) => this.percentPipe.transform(row.discount, '.2'),
        sortKey: (row: Order) => row.discount
      },
    ];
  }

  getOrders(): Order[] {
    return [
      {
        id: 1,
        description: 'first book',
        amount: 2,
        price: 15,
        discount: 0
      },
      {
        id: 2,
        description: 'second book',
        amount: 1,
        price: 42.5,
        discount: 0.1
      },
      {
        id: 3,
        description: 'third book',
        amount: 4,
        price: 12.99,
        discount: 0.05
      },
      {
        id: 4,
        description: 'fourth book',
        amount: 1,
        price: 19.99,
        discount: 0.02
      },
      {
        id: 5,
        description: 'fifth book',
        amount: 8,
        price: 10.25,
        discount: 0.2
      }
    ];
  }
}
