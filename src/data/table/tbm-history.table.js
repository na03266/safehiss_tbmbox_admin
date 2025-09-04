import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const tbmHistory = [
	createTableColumn('workshop', TABLE_COLUMN_TYPES.TEXT, '현장명', '20%'),
	createTableColumn('title', TABLE_COLUMN_TYPES.TEXT, '제목', '25%'),
	createTableColumn('createdByUser', TABLE_COLUMN_TYPES.TEXT, '교육자', '10%'),
	createTableColumn('createdAt', TABLE_COLUMN_TYPES.TEXT, '이수일시', '15%'),
	createTableColumn('id', TABLE_COLUMN_TYPES.DETAIL, '', '5%'),
	createTableColumn('margin', '', '', '1%'),
];

export function useTbmHistoryTable() {
	return reactive(JSON.parse(JSON.stringify(tbmHistory)));
}
