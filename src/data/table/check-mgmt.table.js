import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const checkMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('taskName', TABLE_COLUMN_TYPES.TEXT, '작업명', '50%'),
	createTableColumn('createdBy', TABLE_COLUMN_TYPES.TEXT, '작성자', '15%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '등록일', '20%'),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
	createTableColumn('margin', '', '', '1%'),
];

export function useCheckMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(checkMgmt)));
}
