import { Button, Drawer, Flex, Image, Text, Textarea } from "@mantine/core"
import cx from "clsx"

import { useGetMasterDetailQuery } from "@/pages/master-info/model/query.ts"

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

	const { mutate, isLoading } = useCreateCommentMutation(userCommentData)
	const { data } = useGetMasterDetailQuery({
		master_id: userCommentData!,
		tg_id: userTgInfo?.id,
	})

	const onSubmit = () => {
		if (!userCommentData) return
		const payload: FormValue = {
			user_tg_id: userTgInfo?.id!,
			comment_str: comment,
			master_id: userCommentData!,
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
						src={data?.image || ""}
						withPlaceholder
						alt={"Master Image"}
						width={50}
						height={50}
						radius={"12%"}
					/>
					<Flex direction={"column"} ml={"10px"}>
						<Text component={"p"} className={s.masterName} lineClamp={1}>
							{getValueFromGivenObjectByKey(data, "name")}
							<span className={s.point} />
						</Text>
						<Text className={s.masterProfession} lineClamp={1}>
							{getValueFromGivenObjectByKey(data, "specialization")}
						</Text>
						<Text className={s.masterProfession} lineClamp={1}>
							{getValueFromGivenObjectByKey(data, "date_of_birthday")}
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
