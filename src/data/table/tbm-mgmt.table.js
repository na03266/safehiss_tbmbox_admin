import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const tbmMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('workshop.name', TABLE_COLUMN_TYPES.TEXT, '현장명', '30%'),
	createTableColumn('title', TABLE_COLUMN_TYPES.TEXT, '제목', '30%'),
	createTableColumn('createdBy', TABLE_COLUMN_TYPES.TEXT, '작성자', '10%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '등록일', '15%'),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
	createTableColumn('margin', '', '', '1%'),
];

export function useTbmMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(tbmMgmt)));
}
