import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const checkHistory = [
	createTableColumn('title', TABLE_COLUMN_TYPES.TEXT, '작업명', '55%'),
	createTableColumn('userName', TABLE_COLUMN_TYPES.TEXT, '점검자', '20%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '이수일시', '20%'),
	createTableColumn('id', TABLE_COLUMN_TYPES.DETAIL, '', '5%'),
	createTableColumn('margin', '', '', '1%'),
];

export function useCheckHistoryTable() {
	return reactive(JSON.parse(JSON.stringify(checkHistory)));
}
