import { Dropdown, TextInput } from "@carbon/react"

const Users = () => {
    return (
        <div>
            <h1>Users</h1>
            <p>Create/View Users</p>
            <div
                style={{
                    width: 300
                }}
            >
                <Dropdown
                    id="default"
                    invalidText="Select User"
                    itemToString={item => item ? item.text : ''}
                    items={[
                        {
                            text: 'User'
                        },
                        {
                            text: 'Option 1'
                        },
                        {
                            text: 'Option 2'
                        },
                    ]}
                    label="Select Users"
                    titleText="This is an example title"
                    type="default"
                    warnText="please notice the warning"
                />
            </div>
            <h4 className=" mt-8">Contact Info</h4>
            <div className="w-2/5">
                <div className=" flex justify-between ">
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Full Name"
                            id="text-input-1"
                            invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="text"
                            warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />
                    </div>
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Phone Number"
                            id="text-input-1"
                            invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="number"
                            warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />

                    </div>
                </div>
                <div className="flex justify-between mt-2">
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Email"
                            id="text-input-1"
                            invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="text"
                            warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />
                    </div>
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Address"
                            id="text-input-1"
                            invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="text"
                            warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />

                    </div>
                </div>
                <div className="flex justify-between mt-2">
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Username"
                            id="text-input-1"
                            invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="text"
                            warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />
                    </div>
                    <div
                        style={{
                            width: 300
                        }}
                    >
                        {/* <TextInput type="password" required pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" className="some-class" id="test4" labelText="Password" invalid invalidText="Your password must be at least 6 characters as well as contain at least one uppercase one lowercase, and one number." /> */}

                        <TextInput
                            className="input-test-class mt-4"
                            defaultWidth={300}
                            helperText="Password"
                            id="text-input-1"
                            // invalidText="Error message goes here"
                            onChange={() => { }}
                            onClick={() => { }}
                            placeholder="Placeholder text"
                            size="md"
                            type="password" required pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
                            invalid invalidText="Your password must be at least 6 characters as well as contain at least one uppercase one lowercase, and one number."
                            // warnText="Warning message that is really long can wrap to more lines but should not be excessively long."
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Users