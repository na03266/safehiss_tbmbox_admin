import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const workshopMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('name', TABLE_COLUMN_TYPES.TEXT, '현장명', '30%'),
	createTableColumn('address', TABLE_COLUMN_TYPES.TEXT, '주소', '40%'),
	createTableColumn(
		'isCabinet',
		TABLE_COLUMN_TYPES.IS_CABINET,
		'캐비닛',
		'15%',
	),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
];

export function useWorkshopMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(workshopMgmt)));
}
