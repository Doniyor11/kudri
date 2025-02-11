import { Button, Drawer, Flex, Image, Text, Textarea } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"

import ImageMaster from "@/shared/assets/images/image-master.png"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"

import {
	FormValue,
	useCompleteDrawerStore,
	useCreateCommentMutation,
} from "./model.ts"
import s from "./styles.module.scss"

export const LeaveComment = () => {
	const [
		handleCloseDrawer,
		isCommentDrawerOpen,
		userCommentData,
		setCommentValue,
		comment,
	] = useCompleteDrawerStore((s) => [
		s.handleCloseDrawer,
		s.isCommentDrawerOpen,
		s.userCommentData,
		s.setCommentValue,
		s.comment,
	])
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])

	const { mutate, isLoading } = useCreateCommentMutation()

	const onSubmit = () => {
		const payload: FormValue = {
			user_tg_id: userTgInfo?.id!,
			comment_str: comment,
			master_id: userCommentData?.master_id!,
		}
		mutate(payload)
	}

	return (
		<Drawer
			opened={isCommentDrawerOpen}
			padding={"20px 20px 30px"}
			size={"80%"}
			onClose={handleCloseDrawer}
			position={"bottom"}
			classNames={{
				content: s.drawerRoot,
				close: s.drawerClose,
				body: s.drawerBody,
				title: cx(s.label, s.input),
			}}
			title={"Оставить отзыв"}
		>
			<Flex direction={"column"} h={"100%"} pos={"relative"}>
				<Flex className={s.masterInfo}>
					<Image
						src={ImageMaster}
						alt={"Master Image"}
						width={50}
						height={50}
						radius={"12%"}
					/>
					<Flex direction={"column"} ml={"10px"}>
						<Text component={"p"} className={s.masterName} lineClamp={1}>
							{getValueFromGivenObjectByKey(userCommentData, "masterInfo.name")}
							<span className={s.point} />
						</Text>
						<Text className={s.masterProfession} lineClamp={1}>
							{getValueFromGivenObjectByKey(userCommentData, "masterInfo.name")}
						</Text>
						<Text className={s.masterProfession} lineClamp={1}>
							{dayjs(
								getValueFromGivenObjectByKey(userCommentData, "master.date"),
							).format("DD MMMM YYYY, HH:mm")}
						</Text>
					</Flex>
				</Flex>
				<div className={s.inputsWrapper}>
					<Text className={cx(s.label, s.input)} mb={"10px"}>
						Расскажите как прошел сеанс:
					</Text>
					<Textarea
						placeholder={"Текст"}
						className={s.textarea}
						value={comment}
						onChange={(value) => {
							const val = value.target.value
							setCommentValue(val)
						}}
					/>
				</div>
				<Button
					disabled={!userCommentData || !comment}
					onClick={onSubmit}
					loading={isLoading}
					className={s.btnFilled}
				>
					Оставить отзыв
				</Button>
			</Flex>
		</Drawer>
	)
}
