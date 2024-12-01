export interface IResponseData<T> {
	data: T
	message: string
	statusCode: number
	show: boolean
	status: string
}

export interface Errors {
	input: string
	loc: string[]
	msg: string
	type: string
}

export interface ResponseError {
	detail: Errors[] | string
}
