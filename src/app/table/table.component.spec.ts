import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TableComponent} from './table.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';
import {MatTableModule} from '@angular/material/table';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {SimpleChange} from '@angular/core';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TableComponent],
      imports: [
        MatTableModule,
        MatSortModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        NoopAnimationsModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sorts string columns by key', () => {
    component.isSortable = true;
    component.tableColumns = [
      {key: 'name', label: 'Name', sortable: true, sortKey: (row: any) => row.name.toLowerCase()},
      {key: 'age', label: 'Age', sortable: true, sortKey: (row: any) => row.age}
    ];
    component.tableData = [
      {name: 'Zoe', age: 30},
      {name: 'amy', age: 20}
    ];

    component.ngOnChanges({
      tableColumns: new SimpleChange(null, component.tableColumns, true)
    });
    fixture.detectChanges();
    component.ngAfterViewInit();
    fixture.detectChanges();

    component.matSort.active = 'name';
    component.matSort.direction = 'asc';

    const sorted = component.tableDataSource.sortData(component.tableDataSource.filteredData, component.matSort);
    expect(sorted[0].name).toBe('amy');
  });

  it('sorts number columns by sortKey', () => {
    component.isSortable = true;
    component.tableColumns = [
      {key: 'name', label: 'Name', sortable: true, sortKey: (row: any) => row.name.toLowerCase()},
      {key: 'age', label: 'Age', sortable: true, sortKey: (row: any) => row.age}
    ];
    component.tableData = [
      {name: 'John', age: 30},
      {name: 'Maria', age: 25}
    ];

    component.ngOnChanges({
      tableColumns: new SimpleChange(null, component.tableColumns, true)
    });
    fixture.detectChanges();
    component.ngAfterViewInit();
    fixture.detectChanges();

    component.matSort.active = 'age';
    component.matSort.direction = 'asc';

    const sorted = component.tableDataSource.sortData(component.tableDataSource.filteredData, component.matSort);
    expect(sorted[0].age).toBe(25);
  });
});
