export const UserRole = {
	0: '마스터',
	1: '총괄 관리자',
	2: '현장 관리자',
	3: '사용자',
};

export function getUserRoleOptions(role) {
	return Object.keys(UserRole)
		.filter(key => Number(key) >= role)
		.map(key => {
			return {
				label: UserRole[key],
				value: Number(key),
			};
		});
}
