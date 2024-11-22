import { Button, Drawer, FileInput, Text, Textarea } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"

import { useAddNoteStore } from "@/features/add-note/model"

import { ReactComponent as IconAttach } from "@/shared/assets/images/icon-attach.svg"
import ImageCat from "@/shared/assets/images/image-cat.png"
import { InfoCard } from "@/shared/ui/info-card"

import s from "./styles.module.scss"

dayjs.locale("ru")
export const AddNote = () => {
	const [addNote, setAddNote] = useAddNoteStore((s) => [
		s.addNote,
		s.setAddNote,
	])
	const onClose = () => {
		setAddNote(false)
	}

	return (
		<>
			<Drawer
				size={"100%"}
				opened={addNote}
				onClose={onClose}
				padding={20}
				withCloseButton={false}
				position={"bottom"}
			>
				<div className={s.content}>
					<div className={s.card}>
						<Text className={s.label} component={"p"}>
							Добавить заметку о:
						</Text>
						<InfoCard
							date={"15.10, 8:00"}
							name={"Дора Дуровна"}
							price={"2400р"}
							services={"депиляция ног"}
							image={ImageCat}
							tgLink={"#"}
						/>
					</div>
					<div className={s.inputsWrapper}>
						<Text className={cx(s.label, s.input)}>Заметка о Клиенте</Text>
						<Textarea placeholder={"Наборный текст"} className={s.textarea} />

						<FileInput
							icon={<IconAttach />}
							placeholder="Attach file"
							className={s.fileInput}
						/>
					</div>
				</div>
				<Button className={s.btn} onClick={onClose}>
					Сохранить
				</Button>
			</Drawer>
		</>
	)
}
