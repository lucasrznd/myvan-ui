import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

const Example = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center bg-red-400 w-full">
      <Button>{t('common.save')}</Button>
    </div>
  );
};

export default Example;
