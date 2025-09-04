export function createFormField({
	key = '',
	type = '',
	label = '',
	value = null,
	disable = false,
	required = false,
	options = undefined,
}) {
	return {
		key,
		type,
		label,
		value,
		disable,
		required,
		...(options !== undefined && { options }),
	};
}
