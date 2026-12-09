import pytest
import os
import json

def test_package_json_integrity():
    # Retrieve the package.json file
    base_dir = os.path.dirname(os.path.dirname(__file__))
    package_path = os.path.join(base_dir, "package.json")
    
    # Assert that the Node.js application structure exists
    assert os.path.exists(package_path), "package.json is missing. Invalid Node/React project structure."
    
    # Parse the JSON to ensure it is structurally sound
    with open(package_path, 'r', encoding='utf-8') as f:
        try:
            data = json.load(f)
            # Assert core Node.js keys exist
            assert "dependencies" in data or "devDependencies" in data, "package.json missing dependency arrays."
        except json.JSONDecodeError as e:
            pytest.fail(f"JSON Parsing error in package.json: {e}")
