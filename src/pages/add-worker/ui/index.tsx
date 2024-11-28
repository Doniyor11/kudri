import cx from "clsx"

import { CreateMaster } from "@/features/create-master"

import s from "./styles.module.scss"

export const AddWorker = () => {
	return (
		<div className={cx(s.sectionWrapper, "container")}>
			<CreateMaster />
		</div>
	)
}
