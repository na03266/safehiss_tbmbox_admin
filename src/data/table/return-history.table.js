import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const returnHistory = [
	createTableColumn('tool.name', TABLE_COLUMN_TYPES.TEXT, '장비명', '65%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '반납일시', '25%'),
	createTableColumn('user.name', TABLE_COLUMN_TYPES.TEXT, '반납자', '10%'),
];

export function useReturnHistoryTable() {
	return reactive(JSON.parse(JSON.stringify(returnHistory)));
}
