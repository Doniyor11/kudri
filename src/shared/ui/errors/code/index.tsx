import { FilledButton } from "@/shared/ui/buttons"

import s from "./index.module.scss"

export const CodeErrorComponent = () => {
	const reload = () => {
		location.reload()
	}
	return (
		<div className={s.errorPage}>
			<div>Произошла ошибка</div>
			<FilledButton onClick={reload}>Перезагрузить страницу</FilledButton>
		</div>
	)
}
