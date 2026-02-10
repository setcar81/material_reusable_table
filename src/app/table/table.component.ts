import {AfterViewInit, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild} from '@angular/core';
import {TableColumn} from './TableColumn';
import {MatSort, Sort} from '@angular/material/sort';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';

@Component({
  selector: 'custom-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnChanges, AfterViewInit {

  public tableDataSource = new MatTableDataSource<any>([]);
  public displayedColumns: string[] = [];
  @ViewChild(MatPaginator, {static: false}) matPaginator: MatPaginator;
  @ViewChild(MatSort, {static: true}) matSort: MatSort;

  @Input() isPageable = false;
  @Input() isSortable = false;
  @Input() isFilterable = false;
  @Input() tableColumns: TableColumn[] = [];
  @Input() rowActionIcon: string;
  @Input() paginationSizes: number[] = [5, 10, 15];
  @Input() defaultPageSize = this.paginationSizes[1];

  @Output() sort: EventEmitter<Sort> = new EventEmitter();
  @Output() rowAction: EventEmitter<any> = new EventEmitter<any>();

  @Input() set tableData(data: any[]) {
    this.tableDataSource.data = data ?? [];
    if (this.currentFilter) {
      this.tableDataSource.filter = this.currentFilter;
    }
  }

  private readonly actionColumnId = 'actions';
  private currentFilter = '';

  constructor() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.tableColumns || changes.rowActionIcon) {
      this.updateDisplayedColumns();
      this.configureFilterPredicate();
      this.configureSorting();
    }
  }

  // we need this, in order to make pagination work with *ngIf
  ngAfterViewInit(): void {
    this.tableDataSource.paginator = this.matPaginator;
    this.configureSorting();
  }

  applyFilter(event: Event) {
    this.currentFilter = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.tableDataSource.filter = this.currentFilter;
  }

  emitRowAction(row: any) {
    this.rowAction.emit(row);
  }

  emitSort(sortParameters: Sort) {
    this.sort.emit(sortParameters);
  }

  getCellValue(row: any, column: TableColumn): string {
    if (column.cell) {
      return column.cell(row);
    }
    const value = row?.[column.key as any];
    return value == null ? '' : String(value);
  }

  private updateDisplayedColumns(): void {
    const columnIds = this.tableColumns.map((tableColumn: TableColumn) => String(tableColumn.key));
    this.displayedColumns = this.rowActionIcon ? [this.actionColumnId, ...columnIds] : columnIds;
  }

  private configureSorting(): void {
    if (!this.isSortable || !this.matSort) {
      return;
    }

    this.tableDataSource.sort = this.matSort;
    this.tableDataSource.sortingDataAccessor = (row: any, columnId: string) => {
      if (columnId === this.actionColumnId) {
        return '';
      }
      const column = this.tableColumns.find(col => String(col.key) === columnId);
      if (!column) {
        return '';
      }
      if (column.sortKey) {
        return column.sortKey(row);
      }
      const value = row?.[column.key as any];
      return value == null ? '' : value;
    };
  }

  private configureFilterPredicate(): void {
    this.tableDataSource.filterPredicate = (row: any, filterValue: string) => {
      const term = filterValue.trim().toLowerCase();
      if (!term) {
        return true;
      }
      return this.tableColumns.some((column: TableColumn) => {
        const value = this.getCellValue(row, column);
        return value.toLowerCase().includes(term);
      });
    };
  }

}
