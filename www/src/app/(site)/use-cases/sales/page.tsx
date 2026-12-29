import {
	DepartmentPage,
	departmentMetadata,
} from '@/components/site/use-cases/department-page';

export const metadata = departmentMetadata('sales');

export default function Page() {
	return <DepartmentPage slug="sales" />;
}
