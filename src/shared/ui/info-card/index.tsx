import { Anchor, Box, Flex, Image, Text } from "@mantine/core"
import dayjs from "dayjs"
import { FC } from "react"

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
	const [webAppUser] = useViewerStore((s) => [s.webAppUser])

	const { data } = useGetTelegramUserLink(tgId)
	const { data: currency } = useMasterCurrency(webAppUser?.master_id)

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
						<Text className={s.badge}>
							{price ? `${price} ${currency}` : "-"}
						</Text>
						<Text className={s.badge}>
							{`${day ? dayjs(day).format("DD-MM") : ""}, ${
								start_time
									? `${start_time.split(":")[0]}:${start_time.split(":")[1]}`
									: ""
							}`}
						</Text>
					</Flex>
				</Box>
				<Anchor href={data?.telegram_link || ""} className={s.tgLink}>
					<IconTg />
					<IconArrow />
				</Anchor>
			</Box>
		</div>
	)
}
