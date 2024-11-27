export const getValueFromGivenObjectByKey = (
	object: Record<string, any>,
	key: string | ((object: Record<string, any>) => any),
	onNotFoundValueMsg = "—",
) => {
	if (!key || !object) return onNotFoundValueMsg
	if (typeof key === "function") {
		// eslint-disable-next-line consistent-return
		return key(object)
	}
	const keys = key.split(".")
	let value = object

	for (let i = 0; i < keys.length; i++) {
		if (!value[keys[i]]) return onNotFoundValueMsg

		value = value[keys[i]]
	}
	// eslint-disable-next-line consistent-return
	return value
}
