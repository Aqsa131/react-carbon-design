import {
  SideNav,
  SideNavItems,
  SideNavLink,
  SideNavMenu,
  SideNavMenuItem,
} from '@carbon-labs/react-ui-shell';

import { Fade } from '@carbon/icons-react';
import { useState } from 'react';
import cx from 'classnames';
import { Link } from 'react-router-dom';


const isCurrent = (path) => window.location.pathname === path;

const StoryContent = ({ useResponsiveOffset = true }) => {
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

  // return (
  //   <Content id="main-content" style={style}>
  //     <div className="cds--grid">
  //       <div className="cds--row">
  //         <div className={classNameFirstColumn}>
  //           <h2 style={{ margin: '0 0 30px' }}>Purpose and function</h2>
  //           <p>
  //             The shell is perhaps the most crucial piece of any UI built with
  //             <a href="https://www.carbondesignsystem.com" target="_blank" rel="noopener noreferrer"> Carbon</a>.
  //             It contains the shared navigation framework for the entire design system and ties
  //             the products in IBM’s portfolio together in a cohesive and elegant way.
  //           </p>
  //           <h2 style={{ margin: '30px 0' }}>Header responsive behavior</h2>
  //           <p>
  //             As a header scales down to fit smaller screen sizes, headers with
  //             persistent side nav menus should have the side nav collapse into a
  //             “hamburger” menu.
  //           </p>
  //           <h2 style={{ margin: '30px 0' }}>Secondary navigation</h2>
  //           <p>
  //             The side-nav contains secondary navigation and fits below the header.
  //           </p>
  //         </div>
  //       </div>
  //     </div>
  //   </Content>
  // );
};

const SideBarRouter = () => {
  return (
    <>
      <SideNav
        isFixedNav
        expanded={true}
        isChildOfHeader={false}
        aria-label="Side navigation"
      >
        <SideNavItems>
          <SideNavLink
            renderIcon={Fade}
            href="/"
            aria-current={isCurrent('/') ? 'page' : undefined}>
            Home
          </SideNavLink>
          <SideNavLink
            renderIcon={Fade}
            href="/"
            aria-current={isCurrent('/') ? 'page' : undefined}>
            User Dashboard
          </SideNavLink>
          <SideNavMenu renderIcon={Fade} title="Setup">
            <SideNavMenuItem element={Link} to="/Users">
              Users
            </SideNavMenuItem>
            <SideNavMenuItem href="">
              Job Positions
            </SideNavMenuItem>
            <SideNavMenuItem
              href="/active-link"
              aria-current={isCurrent('/') ? 'page' : undefined}
            >
              Items
            </SideNavMenuItem>
            <SideNavMenuItem href="">
              Vendors
            </SideNavMenuItem>
            <SideNavMenuItem href="">
              Reporting Groups
            </SideNavMenuItem>
          </SideNavMenu>

          <SideNavMenu renderIcon={Fade} title="Training">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu>
          <SideNavMenu renderIcon={Fade} title="CRM">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu><SideNavMenu renderIcon={Fade} title="Media Market Place">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu><SideNavMenu renderIcon={Fade} title="Form">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu><SideNavMenu renderIcon={Fade} title="Tasks">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu><SideNavMenu renderIcon={Fade} title="Analytics">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu><SideNavMenu renderIcon={Fade} title="Plugins/Subscritions">
            <SideNavMenuItem href="/">
              Link A
            </SideNavMenuItem>
            <SideNavMenuItem href="/">
              Link B
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavItems>
      </SideNav>

      <StoryContent useResponsiveOffset={false} />
    </>
  );
};

export default SideBarRouter;
