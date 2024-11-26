import s from "./styles.module.scss"
import {Loader as LoaderComponent} from '@mantine/core'

export const Loader = () => {
    return (
        <div className={s.loaderWrapper}>
            <LoaderComponent color={'#FF90E0'} size={'md'} variant={'bars'}/>
        </div>
    );
};