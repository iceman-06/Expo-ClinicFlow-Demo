import { getMonthLength } from '@/utils/date';

export enum NameProblematicScenarios {
	'Name is blank' = 1,
	'Name is too short' = 2,
	'Name contains invalid characters' = 3,
}

export enum DOBProblematicScenarios {
	'Date of birth is blank' = 1,
	'Date of birth contains invalid characters' = 2,
	'Date of birth has incorrect formatting' = 3,
	'Date of birth has invalid date' = 4,
}

export enum AddressProblematicScenarios {
	'Address is blank' = 1,
	'Address contains invalid characters' = 2,
	'Address is invalid' = 3,
}

export enum PhoneProblematicScenarios {
	'Phone number is blank' = 1,
	'Phone number contains invalid characters' = 2,
	'Phone number has incorrect formatting' = 3,
	'Phone number has incorrect length' = 4,
}

export enum EmailProblematicScenarios {
	'Email is missing @' = 1,
	'Email is missing name' = 2,
	'Email is missing domain' = 3,
	'Email has invalid name' = 4,
	'Email has invalid domain' = 5,
	'Email has invalid characters' = 6,
}

export enum PasswordProblematicScenarios {
	'Password is too short' = 1,
	'Password contains invalid characters' = 2,
}

export function validateName(name: string) {
	const filterRegex = /^[\\p{L}\\p{M}'’.\- ]+$/;

	if (name === '') {
		return 1;
	}

	if (!filterRegex.test(name)) {
		return 2;
	}

	if (name.split(' ').length === 1) {
		return 3;
	}

	return 0;
}

export function validateDOB(phone: string) {
	const filterRegex = /^[0-9-]+$/;

	if (phone === '') {
		return 1;
	}

	if (!filterRegex.test(phone)) {
		return 2;
	}

	let split = phone.split('-');

	if (split.length !== 3) {
		return 3;
	}

	if (Number(split[1]) < 1 || Number(split[1]) > 12) {
		return 4;
	}

	if (
		Number(split[0]) < 1 ||
		Number(split[0]) > getMonthLength(Number(split[1]))
	) {
		return 4;
	}

	if (Number(split[2]) < 1900 || Number(split[2]) > 2027) {
		return 4;
	}

	return 0;
}

export function validateAddress(address: string) {
	const filterRegex = /^[a-zA-Z0-9]+$/;

	if (address === '') {
		return 1;
	}

	if (!filterRegex.test(address)) {
		return 2;
	}

	if (address.length !== 6) {
		return 3;
	}

	if (
		Number.isFinite(Number(address[0])) ||
		!Number.isFinite(Number(address[1])) ||
		Number.isFinite(Number(address[2])) ||
		!Number.isFinite(Number(address[3])) ||
		Number.isFinite(Number(address[4])) ||
		!Number.isFinite(Number(address[5]))
	) {
		return 3;
	}

	return 0;
}

export function validatePhone(phone: string) {
	const filterRegex = /^[0-9-]+$/;

	if (phone === '') {
		return 1;
	}

	if (!filterRegex.test(phone)) {
		return 2;
	}

	let split = phone.split('-');

	if (split.length !== 3) {
		return 3;
	}

	if (split[0].length !== 3 || split[1].length !== 3 || split[2].length !== 4) {
		return 4;
	}

	return 0;
}

export function validateEmail(email: string) {
	const filterRegex = /^[a-zA-Z0-9._%+-@]+$/;

	let split = email.split('@');

	if (split.length != 2) {
		return 1;
	}

	if (split[0].length === 0) {
		return 2;
	}

	if (split[1].length === 0) {
		return 3;
	}

	let splitFirst = split[0].split('.');

	if (splitFirst.length > 2 || splitFirst[0] === '' || splitFirst[1] === '') {
		return 4;
	}

	let splitLast = split[1].split('.');

	if (splitLast.length != 2 || splitLast[0] === '' || splitLast[1] === '') {
		return 5;
	}

	if (!filterRegex.test(email)) {
		return 6;
	}

	return 0;
}

export function validatePassword(password: string) {
	const filterRegex = /^[\x20-\x7E\r\n\t]*$/;

	if (password === '') {
		return 1;
	}

	if (!filterRegex.test(password)) {
		return 2;
	}

	return 0;
}
