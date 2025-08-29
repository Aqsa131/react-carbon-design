
import cx from 'classnames';
import { Button, Modal, Content } from '@carbon/react';

const isCurrent = (path) => window.location.pathname === path;

const SliderContent = ({name}) => {
    const [open, setOpen] = useState(false);

    const classNameFirstColumn = cx({
        'cds--col-lg-13': true,
        'cds--offset-lg-3': useResponsiveOffset,
    });

    const style = {
        height: '100%',
        ...(useResponsiveOffset && {
            margin: '0',
            width: '100%',
        }),
    };
    return (
        <Content id="main-content" style={style}>
            {name= "This is content from slider content"}
        </Content>
    )
}

export default SliderContent