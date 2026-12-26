import {
	DepartmentPage,
	departmentMetadata,
} from '@/components/site/use-cases/department-page';

export const metadata = departmentMetadata('customer-success');

export default function Page() {
	return <DepartmentPage slug="customer-success" />;
}
