import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const borrowHistory = [
	createTableColumn('tool.name', TABLE_COLUMN_TYPES.TEXT, '장비명', '65%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '대여일시', '25%'),
	createTableColumn('createdBy', TABLE_COLUMN_TYPES.TEXT, '대여자', '10%'),
];

export function useBorrowHistoryTable() {
	return reactive(JSON.parse(JSON.stringify(borrowHistory)));
}
