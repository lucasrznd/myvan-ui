import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Car } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

export function AppSidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { state } = useSidebar();

  const sidebarContent = [
    {
      title: t('sidebar.vehicles'),
      path: '/vehicles',
      icon: Car,
    },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarContent.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    size="lg"
                    isActive={location.pathname === item.path}
                    className="data-[active=true]:bg-blue-400 data-[active=true]:text-primary-foreground"
                  >
                    <Link to={item.path}>
                      <item.icon className="h-4! w-4!" />
                      {state === 'expanded' && (
                        <span className="text-base">{item.title}</span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
