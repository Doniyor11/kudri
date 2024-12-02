import { Anchor, Box, Flex, Image, Text } from "@mantine/core"
import { FC } from "react"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left.svg"
import { ReactComponent as IconTg } from "@/shared/assets/images/icon-tg.svg"

import s from "./styles.module.scss"
import { IInfoCardTYpe } from "./types.ts"

export const InfoCard: FC<IInfoCardTYpe> = ({
	image,
	services,
	name,
	price,
	date,
	tgLink,
}) => {
	return (
		<div className={s.card}>
			<Image
				src={image}
				withPlaceholder
				alt={"image-user"}
				radius={"100%"}
				className={s.image}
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
						<Text className={s.badge}>{price || "-"}</Text>
						<Text className={s.badge}>{date || "-"}</Text>
					</Flex>
				</Box>
				<Anchor href={tgLink} className={s.tgLink}>
					<IconTg />
					<IconArrow />
				</Anchor>
			</Box>
		</div>
	)
}
