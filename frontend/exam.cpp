#include <bits/stdc++.h>
using namespace std;

vector<int> maxEntranceCode(vector<int>& playerID, vector<int>& registrtion, int P) {
    vector<int> digits = playerID;
    digits.insert(digits.end(), registrtion.begin(), registrtion.end());

    int n = digits.size();
    int remove = n - P;
    vector<int> stack;

    for (int d : digits) {
        while (!stack.empty() && remove > 0 && stack.back() < d) {
            stack.pop_back();
            remove--;
        }
        stack.push_back(d);
    }

    // Remove extra if still left
    while (remove > 0) {
        stack.pop_back();
        remove--;
    }

    // Keep only first P digits
    stack.resize(P);
    return stack;
}
   
   int main() {
    int M, N, P;
    
    cin >> M;
    vector<int> playerID(M);
    for (int i = 0; i < M; i++) cin >> playerID[i];
    
    cin >> N;
    vector<int> regNum(N);
    for (int i = 0; i < N; i++) cin >> regNum[i];
    
    cin >> P;
    
    vector<int> result = maxEntranceCode(playerID, regNum, P);
    
    for (int i = 0; i < P; i++) {
        cout << result[i];
        if (i != P - 1) cout << " ";
    }
    cout << endl;
}