import { UserRole } from '@/type/user/user-role.enum';

export function transformColumnToRow(columns) {
	const rowCount = columns[0]?.data?.length || 0;

	return Array.from({ length: rowCount }, (_, rowIndex) => {
		return columns.reduce((acc, col) => {
			acc[col.key] = col.data[rowIndex];
			return acc;
		}, {});
	});
}

export function bindDataToColumns(columns, data) {
	return columns.map(col => {
		const key = col.key;
		const columnData = data.map(item => {
			if (['id', 'edit', 'delete', 'detail'].includes(key)) {
				return item.id;
			} else if (key === 'address') {
				return `${item.address ?? ''} ${item.addressDetail ?? ''}`.trim();
			} else if (key === 'role') {
				return UserRole[item.role];
			}

			const keys = key.split('.');
			let value = item;

			for (const k of keys) {
				value = value?.[k];
				if (value === undefined || value === null) break;
			}

			return value ?? '';
		});

		return {
			...col,
			data: columnData,
		};
	});
}
