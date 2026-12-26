import {
	DepartmentPage,
	departmentMetadata,
} from '@/components/site/use-cases/department-page';

export const metadata = departmentMetadata('go-to-market');

export default function Page() {
	return <DepartmentPage slug="go-to-market" />;
}
