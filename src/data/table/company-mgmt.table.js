import { createTableColumn } from '../../model/table-column.model';
import { TABLE_COLUMN_TYPES } from '../../type/table/table-column-type.enum';

import { reactive } from 'vue';

const companyMgmt = [
	createTableColumn('id', TABLE_COLUMN_TYPES.CHECK, '', '2%'),
	createTableColumn('name', TABLE_COLUMN_TYPES.TEXT, '회사명', '15%'),
	createTableColumn('code', TABLE_COLUMN_TYPES.TEXT, '사업자 번호', '10%'),
	createTableColumn('address', TABLE_COLUMN_TYPES.TEXT, '주소', '40%'),
	createTableColumn(
		'isActivated',
		TABLE_COLUMN_TYPES.IS_ACTIVATED,
		'상태',
		'10%',
	),
	createTableColumn('edit', TABLE_COLUMN_TYPES.EDIT, '', '3%'),
	createTableColumn('delete', TABLE_COLUMN_TYPES.DELETE, '', '3%'),
];

export function useCompanyMgmtTable() {
	return reactive(JSON.parse(JSON.stringify(companyMgmt)));
}
