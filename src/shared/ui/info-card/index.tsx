import { Anchor, Box, Flex, Image, Popover, Text } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import { FC, useState } from "react"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left.svg"
import { ReactComponent as IconTg } from "@/shared/assets/images/icon-tg.svg"
import { useViewerStore } from "@/shared/stores/viewer"
import { useMasterCurrency } from "@/shared/stores/viewer/query.ts"
import { useGetTelegramUserLink } from "@/shared/ui/info-card/query.ts"

import s from "./styles.module.scss"
import { IInfoCardTYpe } from "./types.ts"

export const InfoCard: FC<IInfoCardTYpe> = ({
	image,
	services,
	name,
	price,
	tgId,
	start_time,
	day,
}) => {
	const [opened, setOpened] = useState(false)
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])

	const { data } = useGetTelegramUserLink(tgId)
	const { data: currency } = useMasterCurrency(userTgInfo?.id)

	return (
		<div className={s.card}>
			<Image
				src={image}
				withPlaceholder
				alt={"image-user"}
				radius={"100%"}
				width={80}
				height={80}
				fit={"cover"}
				className={s.image}
				classNames={{
					placeholder: s.placeholder,
				}}
			/>
			<Box className={s.content}>
				<Box w={"100%"}>
					<Text component={"p"} className={s.name}>
						{name || "-"}
					</Text>
					<Text component={"p"} className={s.service}>
						<b>Услуги:</b> {services || "-"}
					</Text>
					<Flex w={"100%"} gap={12} mt={8}>
						<Text className={s.badge}>
							{price ? `${price} ${currency || ""}` : "-"}
						</Text>
						<Text className={s.badge}>
							{`${day ? dayjs(day).format("DD-MM") : ""}, ${
								start_time
									? `${start_time.split(":")[0]}:${start_time.split(":")[1]}`
									: ""
							}`}
						</Text>
						<Popover
							opened={opened}
							onChange={setOpened}
							shadow="xl"
							offset={{
								crossAxis: -100,
							}}
							radius={"md"}
							position={"top"}
						>
							<Popover.Target>
								<Anchor
									href={
										tgId && data?.telegram_link
											? data?.telegram_link
											: undefined
									}
									onClick={() => {
										if (!tgId || !data?.telegram_link) {
											setOpened(true)
										}
									}}
									className={cx(s.tgLink, [
										(!tgId || !data?.telegram_link) && s.disabled,
									])}
								>
									<IconTg />
									<IconArrow />
								</Anchor>
							</Popover.Target>

							<Popover.Dropdown>
								<Text className={s.label} component={"p"}>
									У этого пользователя нет телеграмма
								</Text>
							</Popover.Dropdown>
						</Popover>
					</Flex>
				</Box>
			</Box>
		</div>
	)
}
