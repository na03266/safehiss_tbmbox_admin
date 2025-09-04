import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const userMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('name', TABLE_COLUMN_TYPES.TEXT, '이름', '7%'),
	createTableColumn('phone', TABLE_COLUMN_TYPES.TEXT, '휴대폰 번호', '10%'),
	createTableColumn('company.name', TABLE_COLUMN_TYPES.TEXT, '회사명', '10%'),
	createTableColumn('workshop.name', TABLE_COLUMN_TYPES.TEXT, '현장명', '20%'),
	createTableColumn('role', TABLE_COLUMN_TYPES.ROLE, '권한', '10%'),
	createTableColumn(
		'icCardNumber',
		TABLE_COLUMN_TYPES.TEXT,
		'IC카드 번호',
		'16%',
	),
	createTableColumn(
		'isActivated',
		TABLE_COLUMN_TYPES.IS_ACTIVATED,
		'상태',
		'10%',
	),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
	createTableColumn('margin', '', '', '1%'),
];

export function useUserMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(userMgmt)));
}
