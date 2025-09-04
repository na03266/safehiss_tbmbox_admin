export function createTableColumn(
	key,
	type,
	name = '',
	width = 'auto',
	data = [],
) {
	return { key, type, name, width, data };
}
