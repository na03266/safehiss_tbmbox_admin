export function bindHistoryDataToForm(fields, historyData) {
	return fields.map(field => {
		const keyPath = field.key.split('.');
		let value = historyData;

		for (const key of keyPath) {
			value = value?.[key];
			if (value === undefined || value === null) break;
		}

		return {
			...field,
			value: value ?? '',
		};
	});
}

export function bindDataToForm(fields, data) {
	return fields.map(field => {
		const keyPath = field.key.split('.');
		let value = data;
		for (const key of keyPath) {
			if (key === 'address') {
				value = [value?.address ?? '', value?.addressDetail ?? ''];
			} else if (key === 'children') {
				value = Array.isArray(value?.children) ? value.children : [];
			} else {
				value = value?.[key];
			}
			if (value === undefined || value === null) break;
		}
		return {
			...field,
			value: value,
		};
	});
}

export function formToData(fields) {
	return fields.reduce((acc, field) => {
		const { key, value } = field;

		// address 예외 처리
		if (key === 'address') {
			const [addr, addrDetail] = Array.isArray(value) ? value : [value, ''];
			acc.address = addr ?? '';
			acc.addressDetail = addrDetail ?? '';
			return acc;
		} else if (key === 'workshop.id') {
			acc.workshopId = value;
			return acc;
		} else if (key === 'task.id' && Array.isArray(field.value)) {
			acc.taskIds = value;
			return acc;
		} else if (key === 'task.id') {
			acc.taskId = value;
			return acc;
		} else if (key === 'company.name') {
			return acc;
		} else if (key === 'password') {
			return acc;
		} else if (key === 'phone') {
			return acc;
		} else if (key === 'id') {
			return acc;
		}
		const path = key.split('.');
		let cur = acc;

		for (let i = 0; i < path.length - 1; i++) {
			const k = path[i];
			if (cur[k] == null || typeof cur[k] !== 'object') {
				cur[k] = {};
			}
			cur = cur[k];
		}

		const last = path[path.length - 1];
		cur[last] = value;

		return acc;
	}, {});
}

export function applyFieldOptions(content, targetKey, options) {
	const norm = (opts = []) =>
		opts.map(o => ({
			name: o.name ?? o.name ?? String(o.id ?? ''),
			id: o.id ?? o.id,
			...o,
		}));

	const TYPE_MATCH = new Set(['inputselectai', 'inputselect']);

	const walk = nodes => {
		nodes?.forEach(f => {
			const keyBase = String(f?.key ?? '').split('.')[0];
			const typeNorm = String(f?.type ?? '').toLowerCase();

			if (keyBase === targetKey || TYPE_MATCH.has(typeNorm)) {
				f.options = norm(options);
				if ((f.value === undefined || f.value === null) && f.options.length) {
					f.value = f.options[0].value;
				}
			}
			if (Array.isArray(f?.fields)) walk(f.fields);
		});
	};

	walk(content);
}
