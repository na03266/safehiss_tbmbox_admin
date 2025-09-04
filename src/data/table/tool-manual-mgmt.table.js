import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const toolManualMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('name', TABLE_COLUMN_TYPES.TEXT, '장비명', '50%'),
	createTableColumn('isManual', TABLE_COLUMN_TYPES.IS_MANUAL, '상태', '20%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '등록일', '15%'),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
	createTableColumn('margin', '', '', '1%'),
];

export function usetoolManualMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(toolManualMgmt)));
}
