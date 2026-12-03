---
# 더 이상 쓰지 않는 내용이라 사이트 검색에서는 뺍니다.
search: false
---

# 휴지통

더 이상 맞지 않거나 쓰지 않게 된(deprecated) 내용을 지우지 않고 모아 두는 곳이에요.

## 목차

[[toc]]

## C++ 알고리즘 {#cpp-algorithm}

### 알고리즘 정리 {#algorithm-notes}

#### 정렬 알고리즘 (선택, 버블, 삽입, 퀵 정렬) {#cpp-sorting-algorithms}

##### 1. 선택 정렬 ( O(n^2) )

: 배열을 차례대로 탐색하며 탐색하는 항 우측의 항 중 최솟값을 찾아서 위치 변경.

```cpp
int i=0;j=0,min=0,index=0,temp=0;
int array[10]={1, 10, 5, 8, 7, 6, 4, 3, 2, 9};
for(i=0;i<10;i++){
    min=9999;
    for(j=i;j<10;j++){
        if(min>array[j]){
            min=array[j];
            index=j;
        }
    }
    temp=array[i];
    array[i]=array[index];
    array[index]=temp;
}
for(i=0;i<10;i++){
    printf("%d ", array[i]);
}
return 0;
```

##### 2. 버블 정렬 ( O(n^2) )

: 차례대로 두 항씩 비교하며 좌측 항이 크면 자리 변경을 반복. 최댓값이 차례대로 우측에 쌓이는 형태!

```cpp
int i=0,j=0,temp=0;
int array[10]={1,10,5,8,7,6,4,3,2,9};
for(i=0;i<10;i++){
    for(j=0;j<9-i;j++){
        if(array[j]>array[j+1]){
            temp=array[j];
            array[j]=array[j+1];
            array[j+1]=temp;
        }
    }
}
```

##### 3. 삽입 정렬 ( O(n^2) )

: 데이터가 이미 거의 정렬된 상태이면 어떤 알고리즘보다 빠르다는 특징을 가짐.

범위를 점차 넓혀가며 왼쪽으로 최솟값을 모는 형태. (1씩 증가하는 key(i)의 좌측에 있는 항을 정렬)

```cpp
int i=0,j=0,temp=0;
int array[10]={1, 10, 5, 8, 7, 6, 4, 3, 2, 9};
for(i=0;i<10;i++){
    j=i;
    while(j>=0 && array[j]>array[j+1]){
        temp=array[j];
        array[j]=array[j+1];
        array[j+1]=temp;
        j--;
    }
}
for(i=0;i<10;i++){
    printf("%d ",array[i]);
}
return 0;
```

##### 4. 퀵 정렬(분할 정복 알고리즘 중 하나) ( O(n\*logn) )

: 특정한 값(피벗, 보통 첫 번째 원소)을 기준으로 큰 숫자와 작은 숫자를 서로교환한 뒤에 배열을 반으로 나눔.

C++에서 제공해주는 &lt;algorithm> 라이브러리의 sort()함수를 이용하면 편함.(최악의 경우에서도 O(n\*logn)을 보장. [클릭](https://gmlwjd9405.github.io/2018/05/10/algorithm-quick-sort.html)

| <strong>예시 : {5,3,10,8,1,4,9,2,6,7} key값에 밑줄!</strong><br>1-1 : {5,3,2,8,1,4,9,10,6,7}<br>1-2 : {5,3,2,4,1,8,9,10,6,7}<br>1-3 : {1,3,2,4,'5',8,9,10,6,7} 엇갈림! j와 키값 교체<br><br><br>**좌측 파티션**<br>2-1 : {'1',2,3,4,'5',8,9,10,6,7} i=1, j=0 엇갈림.<br>나머지도 보나마나 차례대로 정렬됨<br>2-2 : {'1','2',3,4,'5',8,9,10,6,7}<br>2-3 : {'1','2','3',4,'5',8,9,10,6,7}<br>2-4 : {'1','2','3','4','5',8,9,10,6,7}<br><br><br>**우측 파티션**<br>3-1-1 : {'1','2','3','4','5',8,7,10,6,9}<br>3-1-2 : {'1','2','3','4','5',8,7,6,10,9}<br>3-1-3 : {'1','2','3','4','5',6,7,'8',10,9} 엇갈림.<br><br><br>3-2-1 : {'1','2','3','4','5','6','7','8',10,9} 엇갈림.<br>3-3-1 : {'1','2','3','4','5','6','7','8','9','10'} i=10, j=9 엇갈림. |
| --- |

```cpp
void quickSort(int *data, int start, int end){
    int temp=0;
    //원소가 1개인 경우
    if(start>=end){
        return;
    }
    int key=start;  //key는 첫 번째 원소.
    int i=start+1;  //순방향으로 key보다 큰 값 찾기.
    int j=end;      //역방향으로 key보다 작은 값 찾기.

    while(i<=j){    //탐색하다가 i와 j가 엇갈릴 때 까지 반복.
        //내림차순으로 변경하고 싶을 때는 아래 와일문의 부등호를 반대로 바꿔주면 됨.

        //키 값보다 큰 값을 만날 때까지 오른쪽으로 이동.
        while(data[i]<=data[key]){
            i++;
        }
        //키 값보다 작은 값을 만날 때까지 왼쪽으로 이동.(단 범위 엇나감 방지를 위해 조건 추가)
        while(data[j]>=data[key] && j>start){
            j--;
        }

        //엇갈린 상태이면 j와 키 값 교체.
        if(i>j){
            temp=data[j];
            data[j]=data[key];
            data[key]=temp;
        }else{ //엇갈리지 않았으면 찾은 i와 j 교체.
            temp=data[j];
            data[j]=data[i];
            data[i]=temp;
        }
    }
    quickSort(data,start,j-1); //왼쪽 파티션
    quickSort(data, j+1, end); //오른쪽 파티션
}
```

---

#### 최대공약수와 최소공배수 구하기 {#gcd-lcm}

##### 최대 공약수

**유클리드 호제법**

- 큰 수를 작은 수로 나눠 나머지를 구한다.
- 그 작은 수와 나머지로 다시 나눈다
- 나머지가 0이 될 때 작은 수가 최대공약수다.

<strong>예시 `gcd(48, 18)`</strong>

1. 48 / **18** = 몫이 2, 나머지가 **12**
2. gcd(18, 12)
3. 18 / **12** = 몫이 1, 나머지가 **6**
4. gcd(12, 6)
5. 12 / **6** = 몫이 2, 나머지가 **0**
6. 나머지가 0이 나왔으니, 작은 수인 6이 최대공약수!

```cpp
function gcd(a,b) {
  if (b == 0) return a;
  return a > b ? gcd(b, a % b) : gcd(a, b % a);
}
```

##### 최소공배수

최소 공배수와 최대 공약수의 관계를 이용한다.

![](/assets/img/tistory/2025-02-26-gcd-lcm/img.png)

- 두 숫자를 곱한 값을 최대공약수로 나누면 최소공배수가 나온다.

```cpp
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
```

---

#### 구간 합 시간 초과 해결하기 (JavaScript) {#js-prefix-sum-timeout}

BOJ 11659 : 배열이 주어지고, 여러 번의 구간합을 구하는 문제.

구간합을 매번 직접 계산하면 `O(n*m)`시간 복잡도가 발생한다.

누적합을 이용하면 O(1)로 구간합을 구할 수 있다.

- 배열의 각 위치까지 누적합을 미리 계산해두고, 구간 합을 빠르게 구하는 기법
- 예를 들어 3부터 5까지의 합이면, 5까지의 누적합 - 2까지의 누적합 하면 되니까 빠르게 계산 가능!

```js
const fs = require('fs');
const input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
const [n, m] = input[0].split(' ').map(Number);

input.shift();
let list = input[0].split(' ').map(Number);

// ✅ 누적 합 배열 생성 (Prefix Sum)
let prefixSum = Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
    prefixSum[i] = prefixSum[i - 1] + list[i - 1];
}

input.shift();

// ✅ 쿼리 처리 (O(1) 연산)
let result = [];
for (let i = 0; i < m; i++) {
    const [a, b] = input[i].split(' ').map(Number);
    result.push(prefixSum[b] - prefixSum[a - 1]);  // O(1)로 구간 합 계산
}

console.log(result.join('\n'));  // 한번에 출력 (출력 시간 최적화)
```

---

#### 다익스트라와 플로이드 와샬 {#dijkstra-floyd-warshall}

##### 차이

- **다익스트라** : **하나의 시작점**에서 **다른 모든 정점까지**의 최소 거리

  - 매번 가장 적은 비용을 가진 노드를 하나씩 꺼내, 가장 적은 비용을 하나씩 선택함.

- **플로이드 와샬** : **모든 시작점**에서 에서 **다른 모든 정점까지**의 최단 거리

  - 애초에 거쳐가는 정점을 하나씩 다 설정해서 직접 확인함. 거쳐가는 정점을 기준으로 최단 거리를 구성함.

##### 우선순위 큐를 이용한 다익스트라

- 우선순위큐 + BFS의 형태를 가진다.
- 각 정점까지의 최단거리를 저장하는 배열 dp[]를 유지하고, 정점을 방문할 때마다 인접한 정점을 모두 검사한다.

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

const int INF = 1e9;
int V, E, start;

void dijkstra(int start, vector<vector<pair<int, int>>>& graph) {
	// 노드별 거리 저장용
	vector<int> dist(V+1, INF);
    // 우선순위 큐로 cost가 낮은 순으로 정렬됨
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;

	dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
    	auto [cost, now] = pq.top();
        pq.pop();

        if (dist[now] < cost) continue;

        // 현재 노드에서 이어진 다음 노드 탐색
        for (const auto& [next, weight] : graph[now]) {
        	// 여태 기록해놨던 거리보다 더 적은 비용으로 갈 수 있으면 큐에 push
        	if (dist[next] > cost + weight) {
            	dist[next] = cost + weight;
                pq.push({dist[next], next);
            }
        }
    }

    // 결과 출력
    for (int i=1; i<=V; i++) {
    	if (dist[i] == INF) cout << "INF\n";
        else cout << dist[i] << '\n';
    }
}

int main() {
	cin >> V >> E;
    vector<vector<pair<int, int>>> graph(V+1);

    for (int i=0; i<E; i++) {
    	int a, b, cost;
        cin >> a >> b >> cost;
        graph[a].push_back({cost, b});
        // 양방향일 경우 b->a도 고려해주어야 함.
    }

    cin >> start;
    dijkstra(start, graph);

    return 0;
}
```

##### 모든 쌍 간의 최단거리 구하는 플로이드 와샬

경유점이라는 개념을 알아야 한다.

두 정점 u, v를 잇는 경로가 있다고 할 때, 이 경로는 시작점 u, 끝점 v를 가진다. 이 외에 이 경로는 다른 정점들을 지나쳐서 갈 수도 있다.

[u, n, m, p, v]도 u와 v를 잇는 경로이다. 여기서 [n, m p] 가 경유점이 된다.

이런 식으로 경유점을 이용해서 더 짧은 거리를 찾는 방법이 플로이드 와샬이다.

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

const int INF = 1e9;
int V, E;

int main() {
	cin >> V >> E;
    vector<vector<int>> dist(V+1, INF);

    // 자기 자신까지의 거리는 0
    for (int i=1; i<=V; i++) dist[i][i] = 0;

    for (int i=0; i<E; i++) {
    	int a, b, cost;
        cin >> a >> b >> cost;
        dist[a][b] = c;
    }

    // 플로이드 와샬 알고리즘
    for (int k=1; k<=V; k++) {
    	for (int i=1; i<=V; i++) {
        	for(int j=1; j<=V; j++) {
            	// i -> k에 갈 수 있고, k -> j로 갈 수 있으면
            	if (dist[i][k] != INF && dist[k][j] != INF) {
                	dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }

    // 결과 출력
    for (int i=1; i<=V; i++) {
    	for (int j=1; j<=V; j++) {
        	if (dist[i][j] == INF) cout << "INF ";
            else cout << dist[i][j] << ' ';
        }
        cout << '\n';
    }
}
```

---

### C++ 코딩 테스트 문법 {#cpp-notes}

#### string, 소수 찾기, 에라토스테네스의 체 {#cpp-string-prime-sieve}

<strong>1. n의 약수를 구할 때 n까지의 전체 순회가 아니라, 상한값을 &lt;math.h>의 sqrt(n)까지로 사용해서 돌리면 된다.</strong>

<strong>2. DP를 사용하는 경우는 다음과 같다.</strong>

- 문제를 작은 부분 문제로 나누었을 때, 각 부분 문제의 최적해를 이용해 전체 문제의 최적해를 구할 수 있는 경우
- 동일한 작은 문제들이 반복해서 계산되는 경우
- 이전에 계산된 결과를 저장해 두고 필요할 때 재사용함으로써 계산을 줄일 수 있는 경우.

<strong>3. 약수 구하는 문제에서 상한값을 sqrt(n) 으로 검사해도 효율성 검사에서 100점을 맞지는 못했다.</strong>

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.png)

- 1~n까지 돌면 n\*n으로 O(n^2)이 된다.
- sqrt를 쓰더라도 O(n)이 된다.
- 더 줄일 수 있는 방법..? -> 에라토스테네스의 체

![](/assets/img/tistory/2024-07-20-cpp-string-prime-sieve/img.gif)

- 소수 발견! -> 해당 소수의 배수 제거! 를 120까지 반복하면 된다. 그러면 색칠이 안된 나머지가 소수가 된다는 방법론이다.

```cpp
#include <string>
#include <vector>
#include <math.h>

using namespace std;

bool isSosoo(int x) {
    for (int i=2; i<=sqrt(x); i++) {
        if (x % i == 0) return false;
    }
    return true;
}

int solution(int n) {
    int answer = 0;
    vector<bool> v(n+1, true);
    for (int i=2; i<=n; i++) {
        if (!v[i]) continue;
        if (isSosoo(i)) {
            for (int j=1; j*i <=n; j++) {
                v[i*j] = false;
            }
            answer++;
        }
    return answer;
}
```

<strong>4. 벡터는 동적으로도 선언이 가능하다.</strong>

**5. string에서 원하는 문자 싹 다 제거**

```cpp
str.erase(remove(str.begin(), str.end(), ' '), str.end());
```

**6. string에서 특정 단어의 인덱스 찾기**

```cpp
if (str.find(find_str) != string::npos) {
	int index = str.find(find_str);
}
```

**7. string에서 특정 단어 지우기**

```cpp
str.erase(index, str_find.length());
str.insert(index, ".");
```

---

#### char/string 관련 함수 정리 {#cpp-char-string-functions}

##### char

- `isalpha(ch)` : ch가 알파벳 캐릭터인지 판단
- `isupper(ch)` : ch가 대문자인지 판단
- `islower(ch)` : ch가 소문자인지 판단
- `isalnum(ch)` : ch가 문자 혹은 숫자인지 판단
- `isspace(ch)` : ch가 공백문자인지 판단
- `ch = toupper(ch)` : ch를 대문자로 변환
- `ch = tolower(ch)` : ch를 소문자로 변환

##### string

- `str.erase(시작, 개수)` : str에서 시작부터 개수만큼의 문자를 지움.

  - 이터레이터로 하면 시작~끝으로 지정 가능. 인자 하나만 주면 해당 문자만 지움.

- `str.insert(위치, 문자)` : str에서 특정 위치에 문자를 삽입

- `remove(str.begin(), str.end(), 문자)` : 범위에서 특정 문자를 제외한 문자들을 앞쪽으로 이동시켜 새로운 논리적 끝을 반환.

  - ex) "Hello World" -> "HelloWorld "
  - 그래서 `str.erase(remove(str.begin(), str.end(), 문자), str.end())`를 통해 문장 처음부터 끝까지 특정 문자를 제거할 수 있다.

- `str.replace(시작, 끝, 대체할 단어)` : 시작부터 끝까지의 문자를 대체할 단어로 대체.

- `reverse(str.begin(), str.end())` : 문자열을 반전시킴(algorithm 라이브러리 포함 필요)

---

#### string 순회 반복문 {#cpp-string-iteration}

string 조작할 때 일반적인 for문으로 전체 순회를 했었다.

추가로 알게된 범위 기반 반복문에서 js에서 for in 과 같은 반복문을 사용하는데, 정리하고 되새기려고 기록한다.

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    string s = "example";

    // 1. 일반 for 루프
    for (int i = 0; i < s.length(); i++) {
        cout << s[i] << " ";
    }
    cout << endl;

    // 2. 범위 기반 for 루프
    for (char c : s) {
        cout << c << " ";
    }
    cout << endl;

    // 3. Iterator 사용
    for (string::iterator it = s.begin(); it != s.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 4. 참조를 사용한 범위 기반 for 루프 (각 문자를 수정해야 할 때 용이)
    for (char& c : s) {
        c = toupper(c);
    }
    cout << s << endl; // EXAMPLE

    return 0;
}
```

---

#### map 정렬 {#cpp-map-sort}

Map을 이용하기 위한 기본적인 문법은 아래와 같다.

```cpp
// 선언
map<int, int> m;

// key 1에 value는 10 대입
m[1] = 10;

// key값이 1인 요소를 찾음
if (m.find(1) != m.end()) {
    cout << "맵에 1이라는 키가 있다.\n";
}
else {
    cout << "맵에 1이라는 키가 없다.\n";
}
```

맵은 기본적으로 **key값을 기준으로 오름차순 정렬**되어 있다.<br>내가 풀고자 했던 문제에서는 value값을 기준으로 오름차순 정렬을 해야 했다. 이 경우에는 vector에 담아서 정렬해 쓸 수 있다.

```cpp
vector<pair<int,int>> vec(m.begin(), m.end());
sort(vec.begin(), vec.end(), cmp);
```

value 기준으로 오름차순으로 정렬되도록 cmp함수는 다음과 같이 작성했다.

```cpp
bool cmp(const pair<int,int>& a, const pair<int,int>& b) {
    if (a.second == b.second) return a.first < b.first;
    return a.second < b.second;
}
```

아래 구문으로 찍어서 테스트해보자.

```cpp
for (auto v : vec) {
   cout << "key: "<< v.first << "\n";
   cout << "value: " << v.second << "\n";
}
```

---

#### 코테에서 자주 쓰는 문법 정리 {#cpp-coding-test-syntax}

웹개발로 지원하다보면.. JavaScript 언어로 강제하는데가 있는가 하면 어디는 Python/C++/Java 인 곳도 있고..결국 다 할 줄 알아야된다.. ㅜㅜ 또륵

![](/assets/img/tistory/2025-03-26-cpp-coding-test-syntax/img.png)

자.. 어쨌든 시작해보자면 크게 **STL** 관련된 거랑, **문자열** 관련된 걸로 분리했습니다.

##### STL 관련

###### 1. `find()` – 특정 키 존재 여부 확인

```cpp
if (mp.find(x) != mp.end()) {
    // 키 x가 존재함
}
```

- 적용 가능한 STL : `map`, `set`, `unordered_map`, `unordered_set`

---

###### 2. `pair`, `make_pair`

```cpp
pair<int, int> p = make_pair(3, 4);
int x = p.first;
int y = p.second;
```

---

###### 3. `sort()`

```cpp
vector<int> v = {3, 1, 4};
sort(v.begin(), v.end());    // 오름차순
sort(v.rbegin(), v.rend());  // 내림차순
```

---

###### 4. `priority_queue` - 우선순위 큐, Max-Heap

```cpp
priority_queue<int> pq;  // Max-Heap
pq.push(3);
pq.push(1);
int top = pq.top();  // 3
pq.pop();
```

- 최댓값이나 최솟값에 접근하는 경우
- 값의 추가나 제거가 찾은 경우
- 반대로 정렬된 데이터에서 특정 값을 찾는 경우에는 **이분 탐색**을 이용!

###### Min-Heap 으로 만들기

```cpp
priority_queue<int, vector<int>, greater<int>> minPq;
```

---

###### 5. `lower_bound`, `upper_bound`

```cpp
vector<int> v = {1, 2, 2, 3, 5};
int idx = lower_bound(v.begin(), v.end(), 2) - v.begin();  // 2의 첫 위치
```

- `lower_bound` : value **이상**이 처음 나오는 위치
- `upper_bound` : value **초과**가 처음 나오는 위치

> 정렬된 컨테이너에서 이분탐색 활용할 때 사용

---

###### 6. `memset` – 배열 초기화

```cpp
int arr[100] = {0};
memset(arr, -1, sizeof(arr));  // 모든 요소를 -1로 초기화
```

> 주의: memset은 0, -1 등 단일 바이트 값만 안전하게 초기화할 수 있음

---

###### 7. 벡터 초기화

```cpp
// 1차원 벡터
int N = 10;
std::vector<int> v(N, 0); // 길이 N, 모든 원소 0으로 초기화

// 2차원 벡터
int row = 5, col = 4;
std::vector<std::vector<int>> grid(row, std::vector<int>(col, 0));

std::vector<std::vector<int>> grid2; // 초기값 없는 버전
```

---

###### 8. `unordered_map`, `unordered_set`

- `map`, `set`보다 **빠른 해시 기반 컨테이너**
- 단, **정렬이 필요**하다면 `map`/`set` 사용

```cpp
unordered_map<int, string> um;
um[1] = "hi";
```

---

###### 9. `tie()` - 구조 분해 할당

```cpp
std::pair<int, int> p = {1, 2};
int a, b;
std::tie(a, b) = p; // 구조 분해
```

- js에만 있는 줄 알았는데 C++에도 있네

---

###### 10. 벡터 뒤집기

```cpp
std::reverse(v.begin(), v.end());
```

---

###### 11. `bitset` - 비트마스킹

```cpp
#include <bitset>
std::bitset<4> bs("1010"); // 4비트
bs.set(1); // 1번 비트 ON
bs.reset(1); // 1번 비트 OFF
bs.test(2); // 2번 비트가 켜졌는지
```

##### String 관련

###### 1. 문자열 순회

```cpp
for (char c : s) {
    std::cout << c;
}

for (int i = 0; i < s.size(); i++) {
    std::cout << s[i];
}
```

- `for (a:b)`는 range-based for loop로, C++ 11에 도입된 문법임

###### 범위 기반 for문 - 참조 순회로 성능이득 보기

```cpp
for (auto x : vec) {
    // x는 vec의 요소를 '복사'한 값
}

for (auto& elem : vec) {
    // x는 vec의 요소에 대한 '참조'
}
```

- `&` 키워드를 붙여 참조해서 접근하면 메모리 절약 및 속도를 줄일 수 있음
- 읽기 전용이면 `const auto&`
- 수정할 거면 `auto&`
- 작은 타입(`int`, `char` 등)은 그냥 auto도 괜찮음

---

###### 2. 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

###### 3. `<cctype>` - 문자 관련 함수들

```cpp
#include <cctype>

isalpha(c); // 알파벳인지
isdigit(c); // 숫자인지
islower(c); // 소문자인지

toupper(c); // 대문자로
tolower(c); // 소문자로
```

---

###### 4. 문자 반복해서 초기화하기

```cpp
std::string s(n, 'x'); // x를 n번 반복한 문자열
```

---

###### 5. `substr()` - 문자열 자르기

```cpp
std::string s = "abcdef";
s.substr(1, 3); // "bcd" (1번 인덱스부터 3개)
```

---

###### 6. `find()` - 문자열 찾기

```cpp
s.find("bc");     // 처음 등장하는 위치
s.rfind("bc");    // 마지막 등장 위치
s.find("xyz") == std::string::npos // 없는 경우
```

---

###### 7. `reverse()` - 문자열 반전

```cpp
std::reverse(s.begin(), s.end());
```

---

###### 8. `set`이용해서 문자열에서 문자 중복 제거

```cpp
std::string s = "banana";
std::set<char> unique(s.begin(), s.end());
```

---

###### 9. `getline()` + `stringstream()` - 토큰으로 문자열 쪼개기

```cpp
#include <sstream>
std::string s = "a,b,c";
std::stringstream ss(s);
std::string token;
while (std::getline(ss, token, ',')) {
    std::cout << token << "\n";
}
```

---

### 문제 풀이 {#problem-solving}

풀이는 모두 C++로 작성했습니다.

#### 프로그래머스 소수찾기 {#programmers-find-prime}

##### 풀이 (비효율적 주의)

```cpp
#include <string>
#include <vector>
#include <cmath>
#include <map>
#include <set>
#include <iostream>

using namespace std;

int solution(string numbers) {
    map<int, int> m;
    set<int> s;

    const int limit = pow(10, numbers.length()) - 1;

    // 넘버 미리 맵에 넣어두기
    for (int i=0; i<numbers.length(); i++) {
        int number = numbers[i] - '0';
        if (m.find(number) == m.end()) {
            m.insert({number, 1});
        }
        else {
            m[number]++;
        }
    }

    // 에라토스테네스의 체 구현
    vector<int> v(limit+1);
    for (int i=2; i<=limit; i++) {
        for (int j=2; i*j<=limit; j++) {
            v[i*j] = -1;
        }
    }

    // 본격 만들 수 있는지 체크
    for (int i=2; i<=limit; i++) {
        map<int, int> copyM;
        copyM.insert(m.begin(), m.end());

        if (v[i] != -1) { // 소수면서
            int num = i;
            bool isValid = true;
            while (num > 0) { // 한자리씩 체크
                int digit = num%10;
                if (copyM.find(digit) == copyM.end() || copyM[digit] == 0) {
                    // 맵에 해당 숫자 없거나 개수가 0개면 만들 수 없는 숫자
                    isValid = false;
                    break;
                }
                copyM[digit]--;
                num /= 10;
            }
            if (isValid) {
                s.insert(i);
            }
        }
    }

    return s.size();
}
```

- 가능한 숫자 조합을 숫자가 3개면 3중 for문, 4개면 4중 for문... 이렇게 돌려야 한다고 생각해서 이걸 구현 못하겠다고 생각함
- 그래서 숫자가 3개면 1~999, 4개면 1~9999로 범위를 잡아서 에라토스테네스 체로 그 안에 소수만 남기고
- 남은 소수에 대해서 주어진 숫자의 조합으로 만들 수 있는지 map을 막 카피하고.. 별 짓을 다했다.

##### 더 나은 해결책

```cpp
#include <string>
#include <vector>
#include <set>
#include <cmath>
#include <algorithm>

using namespace std;

set<int> candidates;

// 숫자 조합 생성
void generate(string current, string rest) {
    if (!current.empty()) {
        candidates.insert(stoi(current));
    }
    for (int i = 0; i < rest.size(); i++) {
        string next = rest;
        next.erase(i, 1);
        generate(current + rest[i], next);
    }
}

// 소수 판별 함수
bool isPrime(int num) {
    if (num <= 1) return false;
    if (num == 2) return true;
    if (num % 2 == 0) return false;
    for (int i = 3; i <= sqrt(num); i += 2) {
        if (num % i == 0) return false;
    }
    return true;
}

int solution(string numbers) {
    generate("", numbers);

    int count = 0;
    for (int num : candidates) {
        if (isPrime(num)) {
            count++;
        }
    }
    return count;
}
```

- 후보자 파악은 재귀함수로 할 수 있다. 인자로 (선택된 넘버, 남은 넘버들) 이렇게 해서 재귀로 돌면서 set에 담아주면 더 효율적으로 돌릴 수 있다.

---

#### 프로그래머스 퍼즐 조각 채우기 {#programmers-puzzle}

어떻게 풀까 막연히 생각해보면,

- 테이블 블록을 bfs로 찾고 (A)
- 게임 보드의 빈공간을 bfs로 찾아서 (B)
- A와 B가 같은 모양일 때 블록 칸 수를 answer에 더해주면 되겠는데?

크게 보면 간단한데, **같은 모양을** 판별하는데 시간이 오래걸렸다.

**회전**을 시킬 수 있기 때문이다...

그래서 같은 모양 판별을 하기 위해서 아래 작업들을 해줬다.

<strong>1.</strong> 같은 모양이더라도 누군 (2,4)부터 그려지고, 누군 (3,8)부터 그려지고.. 하면 비교가 어려우므로 **각 블록들의 좌표를 0-base로** 만들어줬다.

그리고 좌표를 시계방향으로 돌리다 보니까 규칙을 발견했다!!!

현재 좌표를 x, y 라고 하고, 90도 시계방향 회전한 좌표를 x', y'라고 하면 **아래 공식이 성립**된다.

- **x' = y**
- **y' = (돌리기 전 height - 1) - x**

![그림으로 설명해보자면 이렇다.](/assets/img/tistory/2025-03-27-programmers-puzzle/img.png)
<p class="img-caption">그림으로 설명해보자면 이렇다.</p>

<strong>2.</strong> 그래서 **height, width**를 블록 구조체에 담았다.

<strong>3.</strong> 더 빨리 걸러지라고 **블록 개수 cnt**도 블록 구조체에 담았다 ^...^히히

##### 소스코드

로직을 미리 주석으로 적어놓고 구현한거라 주석이 좀 많다.

```cpp
#include <string>
#include <vector>
#include <queue>
#include <iostream>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

struct Block {
    vector<Axis> points;
    int width;
    int height;
    int cnt;
};

// 상 하 좌 우
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
#define MAX_DIR 4

int SIZE;
vector<vector<bool>> visited;
vector<bool> visited1D;
vector<Block> tableBlocks;
vector<Block> blankBlocks;

bool sortAxises(const Axis& a, const Axis& b) {
    return a.x == b.x ? (a.y < b.y) : (a.x < b.x);
}
vector<Axis> bfs(vector<vector<int>>& board, int x, int y, int validValue) {
    vector<Axis> axises;
    queue<Axis> q;

    q.push({x, y});
    axises.push_back({x, y});

    while (!q.empty()) {
        Axis now = q.front();
        q.pop();
        for (int i=0; i<MAX_DIR; i++) {
            Axis next = {now.x + dx[i], now.y + dy[i]};

            // 유효성 체크
            if (next.x < 0 || next.x >= SIZE || next.y < 0 || next.y >= SIZE ||
                visited[next.x][next.y] || board[next.x][next.y] != validValue)
                continue;

            visited[next.x][next.y] = true;
            q.push(next);
            axises.push_back(next);
        }
    }

    return axises;
}

Block convertAxisToBlock(vector<Axis> axises) {
    Block block;
    block.cnt = axises.size();
    Axis min = {51, 51};
    Axis max = {-1, -1};

    // 0-base 블록 리스트 만들기 위해 min-max 체크
    for (const Axis& axis : axises) {
        if (min.x > axis.x) min.x = axis.x;
        if (min.y > axis.y) min.y = axis.y;
        if (max.x < axis.x) max.x = axis.x;
        if (max.y < axis.y) max.y = axis.y;
    }

    // 0-base 블록 넣기
    for (const Axis& axis : axises) {
        block.points.push_back({axis.x - min.x, axis.y - min.y});
    }

    // width, height 계산
    block.width = max.y - min.y + 1;
    block.height = max.x - min.x + 1;

    return block;
}

bool checkValidSize(Block& A, Block& B) {
    // 3-1. 칸 수 동일해야됨
    if (A.cnt != B.cnt) return false;
    // 3-2. 가로:세로 비율이 동일해야됨
    if (!(A.width == B.width && A.height == B.height) &&
        !(A.width == B.height && A.height == B.width)) return false;
    return true;
}

bool checkSameAxises(vector<Axis> A, vector<Axis> B) {
    for (int i=0; i<A.size(); i++) {
        if (A[i].x != B[i].x || A[i].y != B[i].y) return false;
    }
    return true;
}

void rotateAxisesClockWise(Block& block) {
    for (int i=0; i<block.points.size(); i++) {
        int tmpX = block.points[i].x;
        block.points[i].x = block.points[i].y;
        block.points[i].y = block.height - 1 - tmpX;
    }
    int tmpW = block.width;
    block.width = block.height;
    block.height = tmpW;
    return;
}

bool checkSameShapeBlock(Block A, Block B) {
    // 회전 공식 1. x'축은 y축 인덱스가 그대로 오고
    // y'축은 거꾸로 x축이 되네!!!!!!!!!!! 유레카다
    // ✅ x' = y, y' = (size - 1) - x;
    // ⚠️ 단, 이 방법은 width, height가 동일해야 함. 정사각형 안에 있어야 함.

    // 회전 공식 2. 만약 width, height가 다르더라도 size대신
    // 각 축에 width, height를 사용하면 괜찮지 않을까?
    // ✅ x' = y, y' = (기존 height(바뀐 width) - 1) - x;
    sort(A.points.begin(), A.points.end(), sortAxises);
    for (int i=0; i<MAX_DIR; i++) {
        // 같은 좌표 체크
        sort(B.points.begin(), B.points.end(), sortAxises);
        if (checkSameAxises(A.points, B.points)) {
            return true;
        }
        // B 블록 회전
        rotateAxisesClockWise(B);
    }
    return false;
}

int solution(vector<vector<int>> game_board, vector<vector<int>> table) {
    int answer = 0;
    SIZE = table.size();

    // 1. 테이블 위에 있는 블록을 다음과 같이 저장
        // 좌표 리스트 (정렬된 상태, 0-베이스)
        // width, height, 칸 수
    visited = vector<vector<bool>>(SIZE + 1, vector<bool>(SIZE + 1, false));
    for (int i=0; i<SIZE; i++) {
        for (int j=0; j<SIZE; j++) {
            if (!visited[i][j] && table[i][j] == 1) {
                visited[i][j] = true;
                vector<Axis> axises = bfs(table, i, j, 1);
                // 리턴받은 블록 리스트를 Block으로 형변환 후 푸시
                tableBlocks.push_back(convertAxisToBlock(axises));
            }
        }
    }

    // 2. 게임 보드의 빈 칸을 bfs로 찾기
        // 얘도 테이블 블록과 같이 0-base로 (x, y) 저장
            // 제로베이스는 minX, minY를 각각 빼서.
        // width, height, 칸 수
    visited = vector<vector<bool>>(SIZE + 1, vector<bool>(SIZE + 1, false));
    for (int i=0; i<SIZE; i++) {
        for (int j=0; j<SIZE; j++) {
            if (!visited[i][j] && game_board[i][j] == 0) {
                visited[i][j] = true;
                vector<Axis> axises = bfs(game_board, i, j, 0);
                // 리턴받은 블록 리스트를 Block으로 형변환 후 푸시
                blankBlocks.push_back(convertAxisToBlock(axises));
            }
        }
    }

    visited1D = vector<bool>(tableBlocks.size() + 1, false);
    // 3. 게임 보드의 빈 칸에 넣을 수 있는 테이블 블록 찾기
    for (int i=0; i<blankBlocks.size(); i++) {
        for (int j=0; j<tableBlocks.size(); j++) {
            // 같은 사이즈면서 사용한 블록 아니고
            if (!checkValidSize(blankBlocks[i], tableBlocks[j]) || visited1D[j]) continue;
            // 회전시켜서 같은 모양이 나오는지
            if (!checkSameShapeBlock(blankBlocks[i], tableBlocks[j])) continue;
            // 해당 블록 사용 완료
            visited1D[j] = true;
            // 블록 사이즈만큼 answer에 추가
            answer += tableBlocks[j].cnt;
            break;
    }

        }

    return answer;
}
```

##### 후기

머리로 푸는 방법 생각하는데만 거의 1시간이 걸렸다.

코드 작성하고 오류까지 해결하니까 거진 2시간이 걸렸다. 오늘 해봤으니 다음엔 더 잘풀어야지

---

#### 백준 14503: 로봇 청소기 {#boj-14503}

##### 겪은 문제 (멍청)

```cpp
7 7
4 2 1
1 1 1 1 1 1 1
1 0 0 0 1 0 1
1 0 1 1 0 0 1
1 0 0 0 0 1 1
1 0 0 1 0 0 1
1 0 0 0 0 0 1
1 1 1 1 1 1 1
>> 답 11
```

위 케이스에서 답이 11이 나와야 했는데 9가 나왔다.

##### 🔍 문제의 원인

게시판을 돌다보니 나처럼 해당 케이스에서 어려움을 겪는 사람이 있었고, 해결사가 댓글에 루트를 달아주었는데, 이런!!! 나랑 영 다른 길을 간다...

![](/assets/img/tistory/2025-03-28-boj-14503/img.png)

알고보니 멍청한 실수를 했다. 방향이 1~4가 아니라 0~3 인데, 나는 1 베이스를 제로베이스로 만든다고 dir을 -1한 뒤 시작했다...?

...

##### 코드

<strong>이해하기 쉬우라고 일부러 주석을 안지웠다.</strong>

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <queue>
using namespace std;

enum floorStatus {
    DIRTY,
    WALL,
    CLEAN
};

vector<vector<int>> floorMap;
int n, m, r, c, d, maxCnt = 0;
// 북 동 남 서 -> +2 % 4 하면 반대 방향이 됨.
int dx[4] = {-1, 0, 1, 0};
int dy[4] = {0, 1, 0, -1};
const int DIR_MAX = 4;

struct Robot {
    int x;
    int y;
    int dir;
    int cnt;
};

void bfs() {
    queue<Robot> q;
    q.push({r, c, d, 0}); // dir은 0-base

    while (!q.empty()) {
        Robot now = q.front();
        q.pop();

        // 현재 칸이 아직 청소되지 않은 경우, 현재 칸을 청소한다.
        if (floorMap[now.x][now.y] == DIRTY) {
            floorMap[now.x][now.y] = CLEAN;
            now.cnt++;
            maxCnt = max(maxCnt, now.cnt);
        }

        // 현재 칸의 주변 4칸 중 청소되지 않은 빈 칸이 없는 경우,
        bool isAnyDirty = false;
        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];
            if (mx < 0 || my < 0 || mx >= n || my >= m) continue;
            if (floorMap[mx][my] == DIRTY) isAnyDirty = true;
        }

        // 바라보는 방향을 유지한 채로 한 칸 후진할 수 있다면 한 칸 후진하고 1번으로 돌아간다.
        // 바라보는 방향의 뒤쪽 칸이 벽이라 후진할 수 없다면 작동을 멈춘다.
        if (!isAnyDirty) {
            int mx = now.x + dx[(now.dir + 2) % 4];
            int my = now.y + dy[(now.dir + 2) % 4];
            if (mx < 0 || my < 0 || mx >= n || my >= m || floorMap[mx][my] == WALL) continue;
            q.push({mx, my, now.dir, now.cnt});
            continue;
        }

        // 현재 칸의 주변 4칸 중 청소되지 않은 빈 칸이 있는 경우,
        // 반시계 방향으로 90도 회전한다.
        int newDir = (now.dir - 1 + 4) % 4;

        // 바라보는 방향을 기준으로 앞쪽 칸이 청소되지 않은 빈 칸인 경우 한 칸 전진한다.
        int mx = now.x + dx[newDir];
        int my = now.y + dy[newDir];
        if (mx >= 0 && my >= 0 && mx < n && my < m) {
            if (floorMap[mx][my] == DIRTY) {
                q.push({mx, my, newDir, now.cnt});
                continue;
            }
        }
        // 앞 칸이 청소 된 칸이면 계속 회전해서 청소 안된 칸을 찾아야 함.
        q.push({now.x, now.y, newDir, now.cnt});

    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> n >> m;
    cin >> r >> c >> d;
    floorMap = vector<vector<int>>(n, vector<int>(m));

    // 1 : 벽, 0 : 청소 안된 곳
    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            cin >> floorMap[i][j];
        }
    }

    bfs();
    cout << maxCnt << '\n';

    return 0;
}
```

---

#### 백준 17143: 낚시왕 {#boj-17143}

상어를 크기순으로 소팅하고 시작해서, 해당 칸에 이미 상어가 있으면 나중에 온 상어는 추가하지 않도록 했다.

##### 🤔 겪은 문제

- 상어를 이동시킬 때 **shark.speed만큼 반복** 하다보니 **시간 초과가 발생**했다.
- 100 (턴) × 1000 (속력) × 10,000 (상어 수) = <strong>1,000,000,000 (10억 번 연산)</strong>
- 1억이면 1~2초정도 걸린다고 하는데, 이 경우면 10초가 넘게된다..

##### 💡 문제 해결

- 현재 위치에서 한 주기를 돌면 다시 현재 위치로 오니까
- 주기를 계산해서 모듈러 연산으로 주기만큼 제거하고 나머지 이동량만큼만 이동시켰다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

struct Shark {
    int x;
    int y;
    int speed;
    int dir;
    int size;
};
// 상 하 우 좌
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, 1, -1};
const int DIR_MAX = 4;

bool cmp(Shark a, Shark b) {
    return a.size >= b.size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int r, c, m, sum = 0;
    vector<Shark> sharks;
    cin >> r >> c >> m;
    vector<vector<int>> sea(r, vector<int>(c, 0));
    for (int i=0; i<m; i++) {
        int rr, cc, s, d, z;
        cin >> rr >> cc >> s >> d >> z;
        sharks.push_back({rr-1,cc-1,s,d-1,z});
        sea[rr-1][cc-1] = z;
    }

    sort(sharks.begin(), sharks.end(), cmp);

    for (int i=0; i<c; i++) {
        // 낚시왕이 오른쪽으로 한 칸 이동한다.
        // 낚시왕이 있는 열에 있는 상어 중에서 땅과 제일 가까운 상어를 잡는다. 상어를 잡으면 격자판에서 잡은 상어가 사라진다.
        for (int j=0; j<r; j++) {
            if (sea[j][i] > 0) {
                sum += sea[j][i];
                sea[j][i] = -1;
                break;
            }
        }

        vector<vector<int>> newSea(r, vector<int>(c, 0));
        vector<Shark> newSharks;

        // 상어가 이동한다.
        for (int j=0; j<sharks.size(); j++) {
            Shark now = sharks[j];
            if (sea[now.x][now.y] == -1) continue;
            // 이동
            int jugi = (now.dir == 0 || now.dir == 1) ? 2 * (r - 1) : 2 * (c - 1);
            int move = now.speed % jugi;
            int x = now.x, y = now.y, d = now.dir;
            for (int s = 0; s < move; ++s) {
                int nx = x + dx[d];
                int ny = y + dy[d];

                // 벽에 닿으면 방향 반대로
                if (nx < 0 || nx >= r || ny < 0 || ny >= c) {
                    if (d == 0) d = 1;
                    else if (d == 1) d = 0;
                    else if (d == 2) d = 3;
                    else if (d == 3) d = 2;

                    // 방향 바꾸고 다시 계산
                    nx = x + dx[d];
                    ny = y + dy[d];
                }

                x = nx;
                y = ny;
            }

            if (newSea[x][y] == 0) {
                newSharks.push_back({x, y, now.speed, d, now.size});
                newSea[x][y] = now.size;
            }
        }
        sharks = newSharks;
        sea = newSea;
    }

    cout << sum << '\n';

    return 0;
}
```

---

#### 백준 14891: 톱니 바퀴 {#boj-14891}

- 왼쪽(9시 방향)과 오른쪽(3시 방향)의 인덱스를 기억해서
- 시계 방향 회전 시 인덱스가 하나씩 줄어들고
- 반시계 방향 회전 시 인덱스가 하나씩 늘어나는 원리를 이용함.

##### 🤔 겪은 문제

- 회전을 하기 전에 양 옆의 노드랑 같은지 체크하고, 회전한 뒤에 다른 값을 가지던 톱니는 반대로 회전해줘야하는데
- 회전을 한 뒤에 양 옆의 노드를 비교하니까 결과가 다르게 나옴 ㅜㅜ

##### 💡 문제 해결

- 회전하는 로직을 재귀함수의 맨 뒤로 이동시켜서 회전을 나중에 수행하도록 변경!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;
struct Topni {
    int leftIdx; // 9시
    int rightIdx; // 3시
};
const int TOPNI_LENGTH = 8;
const int TOPNI_COUNT = 4;
vector<vector<int>> topni(TOPNI_COUNT, vector<int>(TOPNI_LENGTH));
vector<Topni> status(TOPNI_LENGTH, {6, 2});

void rotateTopni(int idx, int rotateDir) {
    status[idx].leftIdx -= rotateDir;
    status[idx].rightIdx -= rotateDir;
    status[idx].leftIdx = (status[idx].leftIdx + TOPNI_LENGTH) % TOPNI_LENGTH;
    status[idx].rightIdx = (status[idx].rightIdx + TOPNI_LENGTH) % TOPNI_LENGTH;
}

void moveTopni(int beforeValue, int beforeRotate, int idx, int dir) {
    // 진행 방향이 우측이면 9시랑 비교해야되고
    int checkValue;
    if (dir == 1) {
        if (beforeValue == topni[idx][status[idx].leftIdx]) {
            return;
        }
    }
    // 왼쪽이면 3시랑 비교
    else if (dir == -1) {
        if (beforeValue == topni[idx][status[idx].rightIdx]) {
            return;
        }
    }
    // 회전
    int newRotate = (beforeRotate == -1) ? 1 : -1;
    const int nextIdx = idx + dir;
    if (nextIdx >= 0 && nextIdx < TOPNI_COUNT) {
        if (dir == 1) {
            moveTopni(topni[idx][status[idx].rightIdx], newRotate, idx + dir, dir);
        }
        else if (dir == -1) {
            moveTopni(topni[idx][status[idx].leftIdx], newRotate, idx + dir, dir);
        }
    }
    rotateTopni(idx, newRotate);
    return;
}

int calculateAnswer() {
    int ans = 0;
    for (int i=0; i<4; i++) {
        int idx12 = status[i].rightIdx - 2;
        idx12 = (idx12 + TOPNI_LENGTH) % TOPNI_LENGTH;
        if (topni[i][idx12] == 1) ans += pow(2, i);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int k;

    for (int i=0; i<TOPNI_COUNT; i++) {
        string str;
        cin >> str;
        for(int j=0; j<TOPNI_LENGTH; j++) {
            topni[i][j] = str[j] - '0';
        }
    }

    cin >> k;
    for (int i=0; i<k; i++) {
        int n, rotateDir;
        cin >> n >> rotateDir;
        n--; // for 0-base

        if (n + 1 < TOPNI_COUNT) {
            // 오른쪽 전파();
            moveTopni(topni[n][status[n].rightIdx], rotateDir, n+1, 1);
        }
        if (n - 1 >= 0) {
            // 왼쪽 전파(인덱스, 진행 방향(+1/-1), 회전 방향(+1/-1));
            moveTopni(topni[n][status[n].leftIdx], rotateDir, n-1, -1);
        }
        rotateTopni(n, rotateDir);
    }
    cout << calculateAnswer() << '\n';

    return 0;
}
```

---

#### 백준 16236: 아기 상어 {#boj-16236}

우리 조카가 보는 아기상어는 귀여운데.. 문제 속 아기 상어는 그렇게 귀엽진 않다.. 약육강식 야생의 상어다.

![](/assets/img/tistory/2025-04-01-boj-16236/img.png)

- 문제 이해의 미흡이 가장 크다....
- 끝까지 다 안읽고 int n.. 하고 코드를 쓰고있다..(^.ㅜ) 습관을 고치자!!!!

##### 🔍 문제 파악

- 상어는 현재 크기만큼의 물고기를 먹어야 사이즈업을 한다!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct sharkMove {
    int x;
    int y;
    int time;
};
int n, sx, sy, sSize = 2, t = 0, eatCnt = 0;
vector<vector<int>> v;
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
const int DIR_MAX = 4;
bool sortQ(sharkMove a, sharkMove b) {
    if (a.x < b.x) return true;
    else if (a.x > b.x) return false;
    else {
        if (a.y < b.y) return true;
        else return false;
    }
}
bool bfsFind() {
    queue<sharkMove> q;
    vector<vector<bool>> visited(n, vector<bool>(n, false));
    vector<sharkMove> ready;
    q.push({sx, sy, 0});
    visited[sx][sy] = true;

    while (!q.empty()) {
        sharkMove now = q.front();
        q.pop();
        if (v[now.x][now.y] > 0 && v[now.x][now.y] <= 6 &&
            v[now.x][now.y] < sSize) {
            if (ready.empty())
                ready.push_back(now);
            else if (ready[0].time == now.time) {
                ready.push_back(now);
            }
            continue;
        }

        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];

            if (mx < 0 || mx >= n || my < 0 || my >= n) continue;
            if (visited[mx][my] || v[mx][my] > sSize) continue;

            visited[mx][my] = true;
            q.push({mx, my, now.time+1});
        }
    }
    if (!ready.empty()) {
        // readyQ 중에서 가장 위에 있으면서, 가장 왼쪽에 있는 물고기 먹음
        sort(ready.begin(), ready.end(), sortQ);
        sharkMove now = ready[0];
        v[now.x][now.y] = 0;
        sx = now.x;
        sy = now.y;
        t += now.time;
        eatCnt++;
        return true;
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> n;
    v = vector<vector<int>>(n, vector<int>(n));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> v[i][j];
            if (v[i][j] == 9) {
                sx = i;
                sy = j;
            }
        }
    }
    v[sx][sy] = 0;

    while (true) {
        // 상어 주변에 있는 상어보다 크기가 작은 물고기 찾기
        if (bfsFind()) {
            if (sSize == eatCnt) {
                sSize++;
                eatCnt = 0;
            }
        }
        else {
            break;
        }
        // 찾으면 해당 물고기 먹고, 상어 크기 증가, 시간 증가
        // 다 돌았는데 못찾으면 종료
    }

    cout << t << '\n';

    return 0;
}
```

---

#### 백준 16235: 나무 재테크 {#boj-16235}

문제 안에 봄, 여름, 가을 겨울이 있는 마치 폭싹 속았수다 같은 문제였다..

![](/assets/img/tistory/2025-04-01-boj-16235/img.webp)

##### 🤔 겪은 문제

- 시간 초과..

  - 로직은 잘못된 게 없는 것 같은데 시간 초과가 났다.

##### 🔍 문제 파악

- 기존 코드에서 vector에 새로 추가할 나무를 다 담아놓고, 매년마다 맨 처음에 age 오름차순 기준으로 정렬했었다.

- 이를 해결하기 위해서 연도에 해당하는 for문 들어가기 전에 정렬을 1번만 하고,

- 나무를 저장하는 자료구조를 deque로 변경하고, 새로 추가될 나무들은 맨 앞에 삽입하도록 수정했다.

  - 이후에는 babyTrees라는 deque를 따로 분리해서 매년 겨울 종료 후 앞에 붙여주도록 했다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <deque>
#include <cmath>
#include <algorithm>

using namespace std;

struct Tree {
    int x;
    int y;
    int age;
};

vector<vector<int>> field;
vector<vector<int>> fertilizer;
// 상하좌우 좌상 좌하 우상 우하
int dx[8] = {-1, 1, 0, 0, -1, 1, -1, 1};
int dy[8] = {0, 0, -1, 1, -1, -1, 1, 1};
const int DIR_MAX = 8;

bool sortTrees(Tree a, Tree b) {
    return a.age < b.age;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int n, m, k;
    cin >> n >> m >> k;

    deque<Tree> aliveTrees;
    fertilizer = vector<vector<int>>(n, vector<int>(n));
    field = vector<vector<int>>(n, vector<int>(n, 5));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> fertilizer[i][j];
        }
    }

    for (int i=0; i<m; i++) {
        int x, y, z;
        cin >> x >> y >> z;
        aliveTrees.push_back({x-1, y-1, z});
    }

    sort(aliveTrees.begin(), aliveTrees.end(), sortTrees);
    for (int i=0; i<k; i++) {
        deque<Tree> newAliveTrees;
        deque<Tree> babyTrees;
        vector<Tree> dieTrees;
        // 봄 : 나이만큼 양분 먹고 나이 증가
        // 어린 순으로 먹고 못/덜먹은 애들은 사망
        for (int j=0; j<aliveTrees.size(); j++) {
            Tree now = aliveTrees[j];
            if (field[now.x][now.y] >= now.age) {
                field[now.x][now.y] -= now.age;
                newAliveTrees.push_back({now.x, now.y, now.age+1});
            }
            else {
                dieTrees.push_back(now);
            }
        }

        // 여름 - 죽은 나무 양분 전환
        for (int j=0; j<dieTrees.size(); j++) {
            Tree now = dieTrees[j];
            field[now.x][now.y] += now.age / 2;
        }

        // 가을 - 나무 번식
        for (int j=0; j<newAliveTrees.size(); j++) {
            Tree now = newAliveTrees[j];
            if (now.age % 5 == 0) {
                // 인접 8칸에 나이 1인 나무 생성
                for (int s=0; s<DIR_MAX; s++) {
                    int mx = now.x + dx[s];
                    int my = now.y + dy[s];
                    if (mx < 0 || mx >= n || my < 0 || my >= n) continue;
                    babyTrees.push_front({mx, my, 1});
                }
            }
        }

        // 겨울
        for (int j=0; j<n; j++) {
            for (int s=0; s<n; s++) {
                field[j][s] += fertilizer[j][s];
            }
        }
        while (!babyTrees.empty()) {
            newAliveTrees.push_front(babyTrees.back());
            babyTrees.pop_back();
        }
        aliveTrees = newAliveTrees;
    }
    cout << aliveTrees.size() << '\n';

    return 0;
}
```

---

#### 백준 14502: 연구소 {#boj-14502}

이전에 낚시왕 문제에서 **1억이면 1~2초정도 걸린다**는 걸 배웠다.

그래서 최악을 생각해보니 1억 미만이길래 아 그럼 완전탐색으로 풀어도 되겠구나 싶어서 무려 6중 for 문을 만들었다 ㅋㅋ

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};
const int DIR_MAX = 4;

int n, m;
const int WALL_MAX = 3;
const int WALL = 1;
const int VIRUS = 2;
const int EMPTY = 0;
vector<vector<int>> v;

int bfs(queue<Axis> viruses) {
    vector<vector<bool>> visited(n, vector<bool>(m, false));
    int cnt = 0;

    while(!viruses.empty()) {
        Axis now = viruses.front();
        viruses.pop();

        if (v[now.x][now.y] == EMPTY) {
            cnt++;
        }

        for (int i=0; i<DIR_MAX; i++) {
            int mx = now.x + dx[i];
            int my = now.y + dy[i];
            if (mx < 0 || mx >= n || my < 0 || my >= m ||
                visited[mx][my] || v[mx][my] != EMPTY) continue;
            visited[mx][my] = true;
            viruses.push({mx, my});
        }
    }

    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int minVirus = 65;
    int emptyCnt = 0;
    cin >> n >> m;

    v = vector<vector<int>> (n, vector<int>(m));
    queue<Axis> viruses;
    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            cin >> v[i][j];
            if (v[i][j] == VIRUS) {
                viruses.push({i, j});
            }
            else if (v[i][j] == EMPTY) {
                emptyCnt++;
            }
        }
    }

    for (int i=0; i<n; i++) {
        for (int j=0; j<m; j++) {
            if (v[i][j] != EMPTY) continue;
            v[i][j] = WALL;

            for (int x=0; x<n; x++) {
                for (int y=0; y<m; y++) {
                    if ((i == x && j == y) || v[x][y] != EMPTY) continue;
                    v[x][y] = WALL;

                    for (int a=0; a<n; a++) {
                        for (int b=0; b<m; b++) {
                            if ((i == a && j == b) ||
                                (x == a && y == b) ||
                                v[a][b] != EMPTY) continue;
                            v[a][b] = WALL;

                            int bfsResult = bfs(viruses);
                            minVirus = min(minVirus, bfsResult);

                            v[a][b] = EMPTY;
                        }
                    }
                    v[x][y] = EMPTY;
                }
            }
            v[i][j] = EMPTY;
        }
    }
    int safe = emptyCnt - minVirus - WALL_MAX;
    cout << safe << '\n';

    return 0;
}
```

---

#### 백준 14890: 경사로 {#boj-14890}

![](/assets/img/tistory/2025-04-02-boj-14890/img.jpg)

##### 💡 해결 방법

- 행 열에 대해 검사하는 bfsRow()와 bfsCol()을 만듦.

  - 재귀로 구현할 수도 있었을텐데 queue를 쓰는게 더 편할 것 같아서 이렇게 짬.

- 그리고 이미 경사로가 만들어진 것을 구분하기 위해 already라는 bool형 벡터를 만들어놓고 탐색 시작.

- 경우의 수는 다음과 같음

  - 앞으로 이동할 곳의 높이가 더 높은 경우
  - 더 낮은 경우

- 각 경우에 맞게 경사로를 설치할 수 있는지 여부를 판단해서 불가하면 false를 리턴하도록 함수를 설계함.

##### 💻 코드 (주석 포함)

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

struct Axis {
    int x;
    int y;
};

int n, l;
vector<vector<int>> v;

bool bfsRow(int idx) {
    // ROW 기준
    vector<int> already(n, false);
    queue<Axis> q;
    q.push({idx, 0});

    while(!q.empty()) {
        Axis now = q.front();
        q.pop();

        int mx = now.x;
        int my = now.y + 1;
        if (my >= n) break;

        // 경사 차이가 2 이상 난다면 불가
        if (abs(v[now.x][now.y] - v[mx][my]) > 1) return false;

        // 경사 차이가 1인데, 경사로를 놓을 수 없으면 불가
        // 1. 앞으로 이동할 높이가 더 높을 때
        if (v[now.x][now.y] < v[mx][my]) {
            // 낮은쪽 길이가 l이상인지, 이미 놓여진 경사로가 없는지 체크
            int startIdx = now.y - l + 1;
            if (startIdx < 0) return false;
            for (int i=now.y; i>=startIdx; i--) {
                if (v[now.x][now.y] != v[now.x][i] || already[i]) return false;
            }

            // 경사로 추가
            for (int i=now.y; i>=startIdx; i--) {
                already[i] = true;
            }
        }

        // 2. 앞으로 이동할 높이가 더 낮을 때
        else if (v[mx][my] < v[now.x][now.y]) {
            // 이동할 곳에 경사로 놓고, l만큼 길이가 유지되는지 확인
            int endIdx = my + l - 1;
            if (endIdx >= n) return false;
            for (int i=my; i<= endIdx; i++) {
                if (v[mx][my] != v[mx][i] || already[i]) return false;
            }

            for (int i=my; i<= endIdx; i++) {
                already[i] = true;
            }
            // l만큼 유지된다면 경사로가 끝나는 위치를 push
            my = endIdx;
        }

        // 위 케이스 모두 통과 시 패스
        q.push({mx, my});
    }
    return true;
}

bool bfsCol(int idx) {
    // COL 기준
    vector<int> already(n, false);
    queue<Axis> q;
    q.push({0, idx});

    while(!q.empty()) {
        Axis now = q.front();
        q.pop();

        int mx = now.x + 1;
        int my = now.y;

        if (mx >= n) break;

        // 경사 차이가 2 이상 난다면 불가
        if (abs(v[now.x][now.y] - v[mx][my]) > 1) return false;

        // 경사 차이가 1인데, 경사로를 놓을 수 없으면 불가
        // 1. 앞으로 이동할 높이가 더 높을 때
        if (v[now.x][now.y] < v[mx][my]) {
            // 낮은쪽 길이가 l이상인지, 이미 놓여진 경사로가 없는지 체크
            int startIdx = now.x - l + 1;

            if (startIdx < 0) return false;
            for (int i=now.x; i>=startIdx; i--) {
                if (v[now.x][now.y] != v[i][now.y] || already[i]) return false;
            }

            // 경사로 추가
            for (int i=now.x; i>=startIdx; i--) {
                already[i] = true;
            }
        }

        // 2. 앞으로 이동할 높이가 더 낮을 때
        else if (v[mx][my] < v[now.x][now.y]) {
            // 이동할 곳에 경사로 놓고, l만큼 길이가 유지되는지 확인
            int endIdx = mx + l - 1;
            if (endIdx >= n) return false;
            for (int i=mx; i<= endIdx; i++) {
                if (v[mx][my] != v[i][my] || already[i]) return false;
            }

            for (int i=mx; i<= endIdx; i++) {
                already[i] = true;
            }
            // l만큼 유지된다면 경사로가 끝나는 위치를 push
            mx = endIdx;
        }

        // 위 케이스 모두 통과 시 패스
        q.push({mx, my});
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    // 하나의 행, 열에 대해서 높이 차이가 날 때
    // 낮은 높이 쪽 길이가 L만큼 이어진다면
    // 경사로를 놓을 수 있음.
    int cnt = 0;
    cin >> n >> l;
    v = vector<vector<int>> (n, vector<int>(n));
    for (int i=0; i<n; i++) {
        for (int j=0; j<n; j++) {
            cin >> v[i][j];
        }
    }

    for (int i=0; i<n; i++) {
        // 행 기준 검사
        if (bfsRow(i)) {
            cnt++;
        }

        // 열 기준 검사
        if (bfsCol(i)) {
            cnt++;
        }
    }

    cout << cnt << '\n';

    return 0;
}
```

---

#### 백준 15684: 사다리 조작 {#boj-15684}

![흐으음...](/assets/img/tistory/2025-04-02-boj-15684/img.jpg)
<p class="img-caption">흐으음...</p>

##### 🤔 겪은 문제

- 백트래킹으로 푸는 방법을 아예 몰라서 1~3중까지 for문으로 구현해 풀려고 하였으나, 코드가 길어지다보니 로직에 오류가 생겼음.
- 그래서 문제를 풀지 못했다 ㅜㅜ 복습을 할 때 참고하려고 가장 마음에 드는 풀이를 보고 글을 적는다.

##### 💡 해결 방법

- DFS 백트래킹을 적용함.

- check() 함수는 열에 대해 순회하며

  - 현재 위치에 true가 있으면 다리를 타고 우측으로 이동하므로 pos를 ++,
  - 현재 위치 좌측에 true가 있으면 다리를 타고 좌측으로 이동하므로 pos를 --해서
  - 최종 pos가 시작한 열과 동일하면 조건을 만족한다고 판단함.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int N, M, H;
int minCnt = 4;
vector<vector<bool>> ladder(31, vector<bool>(11, false));

bool check() {
    for (int i=1; i<=N; i++) {
        int pos = i;

        for (int j=1; j<=H; j++) {
            if (ladder[j][pos]) pos++;
            else if (ladder[j][pos-1]) pos--;
        }

        if (pos != i) return false;
    }

    return true;
}

void DFS(int h, int cnt) {
    if (cnt >= minCnt) return;
    if (check()) minCnt = cnt;

    for (int i=h; i<=H; i++) {
        for (int j=1; j<N; j++) {
            if (ladder[i][j] || ladder[i][j-1] || ladder[i][j+1]) continue;
            ladder[i][j] = true;
            DFS(i, cnt+1);
            ladder[i][j] = false;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N >> M >> H;

    for (int i=0; i<M; i++) {
        int a, b;
        cin >> a >> b; // 1-base
        ladder[a][b] = true;
    }

    DFS(1,0);

    if (minCnt > 3) cout << -1;
    else cout << minCnt;

    return 0;
}
```

---

#### 백준 15685: 드래곤 커브 {#boj-15685}

![from GPT (문제와 연관은 없음)](/assets/img/tistory/2025-04-03-boj-15685/img.png)
<p class="img-caption">from GPT (문제와 연관은 없음)</p>

##### 🤯 실패한 원인

- 드래곤 커브 구현 방법을 생각하는 과정에서 방향 변화에 규칙이 있을 것 같다고 유추는 하였으나,
- 규칙을 발견을 못했고, 공식으로 풀어내지 못함 ㅜㅜ (결국 답안을 보고 풀이했다...)

##### 💡 해결 방법

- 드래곤 커브 n세대는 드래곤 커브 n-1세대의 **방향을 역순**으로 해서, <strong>+1한 뒤(반시계 90도 회전) %4</strong>를 하면 된다.
- (x+1)%4까지는 계산해봤는데 역순일거라고 생각을 전혀 못했다.
- 회전을 하게되면 방향의 순서가 바뀌게 되어서 역순이 되는데 그걸 캐치를 못했다... 다음에 비슷한 문제가 나오면 생각해서 풀 수 있도록 잘 익혀두자!!

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

const int SIZE = 101;
bool board[SIZE][SIZE] = {false,};

int dx[] = {1, 0, -1, 0};
int dy[] = {0, -1, 0, 1};

void drawDragonCurve(int x, int y, int d, int g) {
    vector<int> dirList = {d};
    for (int gen=0; gen<g; gen++) {
        vector<int> reverse;
        for (int i=dirList.size()-1; i>=0; i--) {
            reverse.push_back((dirList[i]+1)%4);
        }
        dirList.insert(dirList.end(), reverse.begin(), reverse.end());
    }
    board[y][x] = true;
    for (int dir : dirList) {
        y += dy[dir];
        x += dx[dir];
        board[y][x] = 1;
    }
}

int countSquares() {
    int cnt = 0;
    for (int i=0; i<SIZE-1; i++) {
        for (int j=0; j<SIZE-1; j++) {
            if (board[i][j] && board[i][j + 1] &&
                board[i + 1][j] && board[i + 1][j + 1]) {
                ++cnt;
            }
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int n;

    cin >> n;
    for (int i=0; i<n; i++) {
        int x, y, d, g;
        cin >> x >> y >> d >> g;
        drawDragonCurve(x, y, d, g);
    }

    cout << countSquares() << '\n';

    return 0;
}
```

---

#### 백준 1149: RGB거리 {#boj-1149}

![](/assets/img/tistory/2025-04-03-boj-1149/img.png)

##### 🤔 겪은 문제

- DFS 백트래킹으로 풀었다가 시간 초과가 발생했다.

##### 💡 해결 방법

- 알고리즘 보기를 눌러보고 DP로 풀어야 한다는 점을 알게됐다. 그래서 DP로 풀이했는데 너무 오랜만에 DP문제 혼자 성공해서 뿌듯해서 로그를 남긴다 😆

- <strong>근데, DP로 풀어야하는 문제인지를 어떻게 알 수 있을까?</strong>

  - 각 집마다 3가지 색상을 선택할 수 있음. 최악의 경우에 **3^1000**이 됨.
  - int의 범위가 -2^31 ~ 2^31 - 1 이므로, 엄~~~~청 큰 수다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int dx[] = {1, 0, -1, 0};
int dy[] = {0, -1, 0, 1};

struct Price {
    int r;
    int g;
    int b;
};

enum COLOR {
    RED,
    GREEN,
    BLUE,
    COLOR_MAX
};

int N;
vector<Price> prices;
int dp[1001][COLOR_MAX];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        int r, g, b;
        cin >> r >> g >> b;
        prices.push_back({r, g, b});
    }

    dp[0][RED] = prices[0].r;
    dp[0][GREEN] = prices[0].g;
    dp[0][BLUE] = prices[0].b;

    for (int i=1; i<N; i++) {
        dp[i][RED] = min(dp[i-1][GREEN] + prices[i].r,
            dp[i-1][BLUE] + prices[i].r);
        dp[i][GREEN] = min(dp[i-1][RED] + prices[i].g,
            dp[i-1][BLUE] + prices[i].g);
        dp[i][BLUE] = min(dp[i-1][RED] + prices[i].b,
            dp[i-1][GREEN] + prices[i].b);
    }

    int minPrice = min({dp[N-1][RED], dp[N-1][GREEN], dp[N-1][BLUE]});

    cout << minPrice << '\n';

    return 0;
}
```

---

#### 백준 1916: 최소비용 구하기 {#boj-1916}

##### 💡 다익스트라 해결 포인트

- 그래프 자체를 `vector<pair<int, int>> buses[N];` 으로 선언해서 a->b로 이어지는 간선을 <strong>`buses[a].push_back({b, 비용});`</strong> 이렇게 표현한다.
- 그래프를 탐색할 때는 **Priority Queue**를 사용해서 비용이 작은 순서로 순회하도록 한다.
- 선언은 오름차순이면 `priority_queue<pair<int, int>> pq;`
- 내림차순이면 `priority_queue<pair<int, int>, vector<pair<int,int>>, less<>> pq;`
- 시작 노드부터 출발해서 누적된 거리를 담기 위한 dist 배열은 최댓값으로 초기화한다.

##### 💻 코드

```ts
#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <algorithm>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    // N개의 도시
    // M개의 버스
    // A->B 버스 비용 최소화

    int N, M, A, B;
    cin >> N >> M;
    vector<pair<int, int>> buses[N+1];
    vector<int> dist(N+1, 100000001);
    for (int i=0; i<M; i++) {
        int de, ar, p;
        cin >> de >> ar >> p;
        buses[de].push_back(make_pair(ar, p));
    }
    cin >> A >> B;

    // 다익스트라
    // 시작점부터 B노드까지 가면서 최솟값 찾기
    priority_queue<pair<int, int>> pq;
    pq.push({0, A}); // 비용, 시작 노드 (앞에 오는 애 기준으로 정렬하니까 무조건 비용이 앞으로 와야 함)
    dist[A] = 0;
    while(!pq.empty()) {
        int cost = pq.top().first;
        int cur = pq.top().second;
        pq.pop();

        if (dist[cur] < cost) continue;

        for (int i=0; i<buses[cur].size(); i++) {
            int next = buses[cur][i].first;
            int nextCost = cost + buses[cur][i].second;
            if (dist[next] > nextCost) {
                dist[next] = nextCost;
                pq.push({nextCost, next});
            }
        }
    }
    cout << dist[B] << '\n';

    return 0;
}
```

---

#### 백준 2096: 내려가기 {#boj-2096}

##### 🤔 겪은 문제

- 최댓값과 최솟값 계산 결과를 담기 위한 배열을 [100000][3] 사이즈로 만들었다.
- 총 byte수로는 360만 = 3600KB = 3.6MB라서 4MB 이내니까 괜찮겠지 했는데 **메모리 초과가 발생**했다.

##### 💡 해결 방법

- 어짜피 이전행과 현재행만 필요한 거기 때문에 dp배열을 [2][3]으로 선언해서 i%2로 줄만 번갈아서 사용해서 해결했다.
- GPT가 이 방식을 **슬라이딩 윈도우**라고 알려줬다.
- 마치 미닫이문이 스르륵 옮겨가듯 조회하는 행이 스르륵...............

![](/assets/img/tistory/2025-04-11-boj-2096/img.jpg)

##### 💻 코드

```ts
#include <iostream>
#include <algorithm>

using namespace std;

int N;
int board[100000][3];
// N 최댓값만큼 만들 필요가 없구나...
// 2줄만 만들고 최근 누적값까지만 기록하고 i % 2 로 줄만 번갈아 사용하면 됨... 충격?
int dpMax[2][3];
int dpMin[2][3];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        cin >> board[i][0] >> board[i][1] >> board[i][2];
    }

    dpMax[0][0] = board[0][0];
    dpMax[0][1] = board[0][1];
    dpMax[0][2] = board[0][2];

    dpMin[0][0] = board[0][0];
    dpMin[0][1] = board[0][1];
    dpMin[0][2] = board[0][2];

    for (int i=1; i<N; i++) {
        int before = (i - 1) % 2;
        dpMax[i % 2][0] = board[i][0] + max(dpMax[before][0], dpMax[before][1]);
        dpMax[i % 2][1] = board[i][1] + max({dpMax[before][0], dpMax[before][1], dpMax[before][2]});
        dpMax[i % 2][2] = board[i][2] + max(dpMax[before][1], dpMax[before][2]);

        dpMin[i % 2][0] = board[i][0] + min(dpMin[before][0], dpMin[before][1]);
        dpMin[i % 2][1] = board[i][1] + min({dpMin[before][0], dpMin[before][1], dpMin[before][2]});
        dpMin[i % 2][2] = board[i][2] + min(dpMin[before][1], dpMin[before][2]);
    }

    int last = (N+1)%2;
    cout << max({dpMax[last][0], dpMax[last][1], dpMax[last][2]}) << ' ' <<
    min({dpMin[last][0], dpMin[last][1], dpMin[last][2]}) << '\n';

    return 0;
}
```

---

#### 백준 9251: LCS {#boj-9251}

![](/assets/img/tistory/2025-04-15-boj-9251/img.png)

##### 🤔 겪은 문제

- 한 글자씩 이동시켜가면서.. 누적해서 탐색해야하나? 생각을 했는데 풀이 방법이 떠오르질 않았다.
- 보통 이러면 DP더라.

##### 💡 해결 방법

- A문자열에 대한 인덱스 i, B문자열에 대한 인덱스 j를 1씩 증가시켜가면서 LCS값을 누적하며 계산해서 최종적으로 [A문자열 길이][B문자열 길이]를 알아낸다. -> **DP**로 풀이해야 한다.

- DP설계하기 : <strong>dp[i][j]</strong>를 A문자열의 i번째 문자까지 부분 문자열과, B문자열의 j까지 부분 문자열 간의 LCS 길이라고 하자.

- **점화식** 세우기

  - dp[i][j]가 같으면 현재 비교하는 문자 이전 까지 비교한 거에 1더한거 => **dp[i][j] = dp[i-1][j-1] + 1**
  - 같지 않으면 A에서 하나 빼고 & B 그대로, A 그대로 & B에서 하나 뺀거 중에 더 큰 LCS값 가져오기. => <strong>max(dp[i-1][j], dp[i][j-1])</strong> (현재 비교하는 문자열을 포함해도 괜찮으므로)

##### 💻 코드

```ts
#include <iostream>
#include <vector>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    string A, B;
    cin >> A >> B;
    int n = A.size(), m = B.size();

    vector<vector<int>> dp(n+1, vector<int>(m+1, 0));

    for (int i=1; i<=n; i++) {
        for (int j=1; j<=m; j++) {
            if (A[i-1] == B[j-1])
                dp[i][j] = dp[i-1][j-1] + 1;
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }

    cout << dp[n][m] << '\n';
    return 0;
}
```

---

#### 백준 12865: 평범한 배낭 {#boj-12865}

![](/assets/img/tistory/2025-04-15-boj-12865/img.png)

##### 🤔 겪은 문제

- 문제 해결 아이디어가 안떠올랐다. 완전 탐색으로 풀면 시간 초과였다. 역시나 DP였다.

##### 💡 해결 방법

- DP최소 단위를 설계한다.

  - **dp[n]을 n무게일 때 최대 가치**라고 하자.

- 점화식을 세운다.

  - <strong>dp[i] = max(dp[i], dp[i - weight[i]] + value[i]);</strong>

- 포인트는 순회를 **거꾸로** K에서부터 1씩 줄여나가며 한다는 것이다.

  - 1에서 부터 돌면 점화식에서 더 작은 값을 이용하기 때문에, 이미 계산한 물건을 또 담을 수 있다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int N, K;
    cin >> N >> K;

    vector<int> weight(N), value(N);
    for (int i = 0; i < N; i++) {
        cin >> weight[i] >> value[i];
    }

    vector<int> dp(K + 1, 0);
    for (int i = 0; i < N; i++) {
        for (int w = K; w >= weight[i]; w--) {
            dp[w] = max(dp[w], dp[w - weight[i]] + value[i]);
        }
    }
    cout << dp[K] << '\n';
    return 0;
}
```

---

#### 백준 17070: 파이프 옮기기 1 {#boj-17070}

##### 🤔 겪은 문제

- 한 번 지나간 길을 다시 안가는 문제가 있었다. visited[방향][x][y] 배열 때문이었다.

##### 💡 해결 방법

- 최단거리가 아니므로, visited 배열이 필요가 없다. bfs로 모든 루트를 돌면서 도달하는 cnt만 재면 되었던 문제다.

##### 💻 코드

```cpp
#include <iostream>
#include <queue>
using namespace std;

int N, cnt = 0;
bool board[16][16];

enum DIR {
    HOR,
    VER,
    DIAG
};

enum MAP {
    EMPTY,
    WALL
};

struct Pipe {
    int x;
    int y;
    int dir;
};

bool checkEnd(Pipe p) {
    if (p.dir == HOR && p.x == N-1 && p.y == N-2) return true;
    else if (p.dir == VER && p.x == N-2 && p.y == N-1) return true;
    else if (p.dir == DIAG && p.x == N-2 && p.y == N-2) return true;
    return false;
}

void bfs() {
    queue<Pipe> q;
    q.push({0, 0, HOR});

    while (!q.empty()) {
        Pipe now = q.front();
        q.pop();
        if (checkEnd(now)) {
            cnt++;
            continue;
        }

        if (now.dir == HOR) { // 가로
            // 가로 이동
            if (now.y+2 < N && board[now.x][now.y+2] == EMPTY) {
                q.push({now.x, now.y+1, HOR});
            }
            // 대각 이동
            if (now.y+2 < N && now.x+1 < N &&
                board[now.x][now.y+2] == EMPTY && board[now.x+1][now.y+1] == EMPTY &&
                board[now.x+1][now.y+2] == EMPTY) {
                q.push({now.x, now.y+1, DIAG});
            }
        }
        else if (now.dir == VER) { // 세로
            // 세로 이동
            if (now.x+2 < N && board[now.x+2][now.y] == EMPTY) {
                q.push({now.x+1, now.y, VER});
            }
            // 대각 이동
            if (now.x+2 < N && now.y+1 < N &&
                board[now.x+2][now.y] == EMPTY && board[now.x+1][now.y+1] == EMPTY &&
                board[now.x+2][now.y+1] == EMPTY) {
                q.push({now.x+1, now.y, DIAG});
            }
        }
        else if (now.dir == DIAG){ // 대각선
            // 가로 이동
            if (now.x+1 < N && now.y+2 < N &&
                board[now.x+1][now.y+2] == EMPTY) {
                q.push({now.x+1, now.y+1, HOR});
            }
            // 세로 이동
            if (now.x+2 < N && now.y+1 < N &&
                board[now.x+2][now.y+1] == EMPTY) {
                q.push({now.x+1, now.y+1, VER});
            }
            // 대각 이동
            if (now.x+2 < N && now.y+2 < N &&
                board[now.x+1][now.y+2] == EMPTY && board[now.x+2][now.y+1] == EMPTY &&
                board[now.x+2][now.y+2] == EMPTY) {
                q.push({now.x+1, now.y+1, DIAG});
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> N;
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> board[i][j];
        }
    }

    bfs();

    cout << cnt << '\n';

    return 0;
}
```

![](/assets/img/tistory/2025-04-16-boj-17070/img.png)

---

#### 백준 1753: 최단경로 (priority_queue 선언법) {#boj-1753}

##### 🤔 겪은 문제

- 다익스트라로 풀었는데 시간 초과가 발생했다.
- **priority_queue의 기본값**은 **내림차순 정렬**인 것을 망각했다.

##### 📌 priority_queue 선언 방법

```cpp
template<
    class T,
    class Container = std::vector<T>,
    class Compare = std::less<typename Container::value_type>
> class priority_queue;
```

- 인자 설명

  - **T** : 정렬할 요소의 타입, 큐에 저장할 타입

  - **Container** :내부적으로 데이터를 어떻게 저장할지를 나타내는 컨테이너 타입

  - **Compare** :요소를 정렬할 기준이 되는 함수 객체(함수 포인터 또는 functor)

    - <strong>less&lt;T></strong>: 큰 값을 먼저 꺼냄 → Max Heap (기본값)
    - <strong>greater&lt;T></strong>: 작은 값을 먼저 꺼냄 → Min Heap

- 그래서 다음과 같이 선언하면 내림차순이 된다.

  - priority_queue&lt;pair&lt;int, int>, vector&lt;pair&lt;int, int>>, greater&lt;>> pq;

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int INF = 1e7;
int V, E, K; // 정점 수 (1~), 간선 개수, 시작 정점 번호

void dajikstra(vector<vector<pair<int, int>>> &graph, vector<int> &dist) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; // 정점, 누적 거리
    pq.push({0, K});
    dist[K] = 0;
    while (!pq.empty()) {
        auto [sumDir, node] = pq.top();
        pq.pop();

        for (const auto &[next, dir] : graph[node]) {
            if (dist[next] == INF || dist[next] > sumDir + dir) {
                dist[next] = sumDir + dir;
                pq.push({sumDir + dir, next});
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    cin >> V >> E >> K;
    vector<vector<pair<int, int>>> graph(V+1);
    vector<int> dist(V+1, INF);

    // vector<pair<int, int>> graph[E];
    for (int i=0; i<E; i++) {
        int u, v, w;
        // u -> v, 가중치 w
        cin >> u >> v >> w;
        graph[u].push_back({v, w});
    }

    // 각 정점까지 최단경로 저장 시작점은 0
    dajikstra(graph, dist);

    for (int i=1; i<=V; i++) {
        if (dist[i] == INF) {
            cout << "INF" << '\n';
        }
        else {
            cout << dist[i] << '\n';
        }
    }

    return 0;
}
```

---

#### 백준 5639: 이진 검색 트리 {#boj-5639}

풀이 방법을 생각해내지 못해서 결국 검색해서 풀었다.

참고로, 입력 종료를 위해 EOF를 입력하려면 맥(리눅스)기준으로 **Cmd + D**를 입력하면 된다.

##### 💡 해결 방법

- 전위 순회로 **30 24 5 28 45** 다음과 같은 트리가 있을 때,
- 30(루트)을 기준으로 더 큰 값이 나오기 전까지는 모두 왼쪽 자식 노드에 해당한다. **30 (24 5 28) 45**
- 그리고 나머지는 오른쪽 자식 트리에 해당하게 된다.
- 이 탐색을 재귀적으로 반복해서, 탐색하는 범위가 1개가 되는 경우나 맨 마지막 노드일 경우에 출력해주면 된다.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>

using namespace std;

vector<int> v;

void printPost(int start, int end) {
    if (start >= end) return;
    if (start == end-1) {
        cout << v[start] << '\n';
        return;
    }

    // 현재 노드보다 더 큰 값이 등장하면 그 전까지 왼쪽 자식
    // 그 노드는 오른쪽 자식임 -> 현재보다 더 커지는 인덱스 찾음
    int idx = start + 1;
    while (idx < end) {
        if (v[start] < v[idx]) break;
        idx++;
    }

    // 왼 -> 오 -> 본인 순서로 출력해야 하므로 순서대로 호출
    printPost(start + 1, idx);
    printPost(idx, end);
    cout << v[start] << '\n';
    return;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    while (cin >> n) {
        v.push_back(n);
    }

    printPost(0, v.size());

    return 0;
}
```

---

#### 백준 9935: 문자열 폭발 {#boj-9935}

##### 🤔 겪은 문제

- 시간 초과

##### 💡 해결 방법

- substr로 폭발 이전꺼 + 폭발 이후꺼 를 잘라서 더했더니 시간 초과가 발생했다.
- result배열에 하나씩 추가하며 폭발 시 폭발 문자열 길이만큼만 지우도록 하여 시간 초과를 해결했다.

##### 💻 코드

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    string str, boom;
    cin >> str >> boom;

    string result = "";
    int boomLen = boom.length();

    for (char ch : str) {
        result += ch;
        if (result.length() >= boomLen) {
            if (result.substr(result.length() - boomLen) == boom) {
                result.erase(result.end() - boomLen, result.end());
            }
        }
    }

    cout << (result.empty() ? "FRULA" : result) << '\n';
    return 0;
}
```

---

#### 백준 10830: 행렬 제곱 {#boj-10830}

##### 🤔 겪은 문제

- 5 \* 5 \* 100,000,000,000 = **2조5천억번**의 제곱연산...
- 1억번이 1~2초니까 1조번의 연산이면 10000~20000초임(시간초과가 안나는게 이상)

<strong>💡 해결 방법</strong>

- 지금은 계속 원본 행렬만 곱하는데 a2 \* a = a3.. 이런 식으로 **원본 행렬의 제곱끼리 곱하는 방식**을 이용하는건 어떨까?

- 단, 2의 제곱수가 아닌 **5와 같은 수**면 a2 \* a2 \* a라는 걸 어떻게 계산해서 구하지? log연산을 해야하는건가?

  - 10이면 a4 \* a4 \* a2

- 2조 5천억은 2의 42제곱이라고 함. 그러니까 연산 횟수를 줄일 수 있을 것 같음.

##### 💻 코드

```cpp
#include <iostream>
#include <vector>
using namespace std;

int N;
using Matrix = vector<vector<int>>;

Matrix multiply(Matrix& A, Matrix& B) {
    Matrix result(N, vector<int>(N, 0));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            for (int k=0; k<N; k++) {
                result[i][j] = (result[i][j] + A[i][k] * B[k][j]) % 1000;
            }
        }
    }
    return result;
}

Matrix power(Matrix A, long long exp) {
    if (exp == 1) {
        // 모든 원소를 1000으로 나눠줌
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) {
                A[i][j] %= 1000;
            }
        }
        return A;
    }

    Matrix half = power(A, exp / 2);
    Matrix result = multiply(half, half);
    if (exp % 2 == 1) {
        result = multiply(result, A);
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    long long B;
    cin >> N >> B;

    Matrix A(N, vector<int>(N));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> A[i][j];
        }
    }

    Matrix answer = power(A, B);
    for (const auto& row : answer) {
        for (int val : row) {
            cout << val % 1000 << ' ';
        }
        cout << '\n';
    }
    return 0;
}
```

##### ⏰ 시간 초과되었던 기존 코드

```cpp
int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int N, B;
    cin >> N >> B;
    vector<vector<int>> v(N, vector<int>(N, 0));
    vector<vector<int>> accuV(N, vector<int>(N, 0));
    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cin >> v[i][j];
            accuV[i][j] = v[i][j];
        }
    }

    for (int t=0; t<B - 1; t++) {
        vector<vector<int>> newV(N, vector<int>(N, 0));
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) {
                // i행과 j열 각각의 원소의 곱 더한거
                int sum = 0;
                for (int k=0; k<N; k++) {
                    sum += (accuV[i][k] * v[k][j]) % 1000;
                    // cout << v[i][k] << " * " << v[k][j] << " = " << v[i][k] * v[k][j] << '\n';
                }
                newV[i][j] = sum % 1000;
            }
        }
        accuV = newV;
    }

    for (int i=0; i<N; i++) {
        for (int j=0; j<N; j++) {
            cout << accuV[i][j] << ' ';
        }
        cout << '\n';
    }
    return 0;
}
```

---

#### 백준 1525: 퍼즐 {#boj-1525}

##### 🤔 겪은 문제

- 방문처리를 맵 전체를 담기에는 메모리를 많이 잡아먹을 것 같고..
- 하지만 0의 위치만으로는 방문처리를 정확히 할 수 없음..

##### 💡 해결 방법

- 전체 상태를 하나의 키로 저장하기 위해서 set을 이용함.
- 1 2 3<br>4 5 6<br>7 0 8 이면 -> <strong>"123456708"</strong>을 set에 등록해서 방문 처리처럼 사용함.

##### 💻 코드

```cpp
#include <iostream>
#include <queue>
#include <unordered_set>
#include <string>

using namespace std;

int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};

int bfs(string start) {
    unordered_set<string> visited;
    queue<pair<string, int>> q;

    visited.insert(start);
    q.push({start, 0});
    while (!q.empty()) {
        auto [mapStr, cnt] = q.front();
        q.pop();

        if (mapStr == "123456780") return cnt;

        int zeroIdx = mapStr.find('0');
        int x = zeroIdx / 3;
        int y = zeroIdx % 3;

        for (int dir = 0; dir < 4; dir++) {
            int mx = x + dx[dir];
            int my = y + dy[dir];

            if (mx < 0 || mx >= 3 || my < 0 || my >= 3) continue;

            int nextZeroIdx = mx * 3 + my;

            string next = mapStr;
            swap(next[zeroIdx], next[nextZeroIdx]);

            if (visited.find(next) == visited.end()) {
                visited.insert(next);
                q.push({next, cnt+1});
            }
        }
    }

    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL); cout.tie(NULL);

    int x, y;
    string start = "";
    for (int i = 0; i < 9; i++) {
        int num;
        cin >> num;
        start += to_string(num);
    }

    cout << bfs(start) << '\n';

    return 0;
}
```


## 회고 {#retro}

### 블로그를 만들며 {#blog-history}

#### 첫 글 {#first-post}

###### This is my first post.

[이 포스팅](https://jjikin.com/posts/Jekyll-Chirpy-%ED%85%8C%EB%A7%88%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-Github-%EB%B8%94%EB%A1%9C%EA%B7%B8-%EB%A7%8C%EB%93%A4%EA%B8%B0(2023-6%EC%9B%94-%EA%B8%B0%EC%A4%80)/) 게시자분께 참 많은 도움을 받았다.

블로그를 생성하기까지 우여곡절이 많았지만,
yml 파일이 뭔지, github 상에서 배포가 어떻게 이루어지는지
공부할 수 있던 시간이었다.

이제 자야겠다 :)

---

#### Jekyll로 블로그를 만들긴 했는데, Jekyll이 뭐야? {#what-is-jekyll}

최근에 깃허브 블로그를 무작정 🤛**구글링 파워**🤜로 만들었고, 가장 쉽게 접할 수 있었던 Jekyll이란 테마를 이용했다. 이걸 한 선배에게 얘기하게 되었고, **"jekyll로 만들었어? gatsby로 같이 만들어볼래?"** 라는 제안을 받게 되었다.

gatsby는 뭐고.. 내가 여태 빌드하면서 사용했던 명령어(ruby).. 하며, 빌드한 결과물로 만들어졌던 gem파일 하며.. 이러한 모든 것을 이해하면서 사용한 것이 아니라 단순히 따라하기에 급급했기에 만들며 사용했던 jekyll에 대해 속속이 공부해보려고 한다.


|    |    |
|-------|-------|
| ![](/assets/img/zzal/chiikawa.jpg) | ＿人人人人人人人＿<br>＞ 공부 같이하자！＜<br>￣^Y^Y^Y^Y^Y^￣<br> |

##### 개념 익히기
###### Jekyll이란?
- **정적 사이트 생성기** : 동적인 웹 애플리케이션과는 달리 정적인 웹 사이트를 생성하는 도구. 웹 사이트의 콘텐츠를 사전에 생성하여 HTML파일로 만든다.
  내가 만든 블로그는 이 정적 파일을 웹 서버에(github를 통해) 호스팅하기만 한 것!
- Jekyll의 특징 : **Ruby로** 작성됨. Markdown으로 콘텐츠를 작성하고, **Liquid 템플릿 엔진**을 사용해 빠르게 웹 사이트를 생성한다.

###### Ruby란?
- **동적 프로그래밍 언어** : 프로그램이 실행될 때 데이터 타입을 미리 지정하지 않고, 런타임에 변수의 타입이 동적으로 결정되는 프로그래밍 언어. (동적 타이핑이라고도 함.)
- 객체지향 프로그래밍 언어의 일종.
- 가비지 컬렉션을 통해 메모리 관리를 자동으로 처리함.
- 인터프리터 언어(스크립트 언어)로, 코드를 수정 후 즉시 실행이 가능

###### Gem이란?
- Ruby 프로그래밍 언어에서 사용되는 패키지 관리 도구.
- Ruby 프로젝트에서 사용되는 라이브러리와 의존성 패키지를 설치할 수 있다.

###### Liquid 템플릿 엔진이란?
- 웹 애플리케이션과 웹 사이트에서 동적인 콘텐츠를 생성하는 데 사용되는 템플릿 엔진 중 하나이다.
- 간단하고 직관적인 문법으로 이루어져있다.
- 변수의 값을 HTML 문서에 출력이 가능.
- 모듈화된 디자인을 구현하기에 용이하다.

##### Jekyll 블로그 만들며 사용한 명령어/파일 분석하기
1. `npm install`
  - npm(Node Package Manager)을 이용해 Node.js 프로젝트에서 사용하는 패키지(라이브러리)를 설치하는 명령어. 모듈을 설치하는 것.
  - 다음과 같은 과정을 거친다. **의존성 확인**(`package.json` 파일에서 정의된 종속성(dependencies) 목록을 확인), **패키지 다운로드**, **로컬 설치**(다운로드 한 패키지를 프로젝트의 `node_modules`디렉토리에 설치함.)
2. `npm run build`
  - 프로젝트를 빌드하고, 하나의 파일로 번들링하거나 압축하여 성능을 최적화 하고, 빌드 환경에 맞게 설정을 다르게 조정하고, 에러를 확인하고 테스트하기도 한다.
  - package.json 파일에 정의된 스크립트 중 하나를 실행하는 것이다.
3. `jekyll serve`
  - 로컬 개발 서버가 시작되어 Jekyll 프로젝트를 로컬에서 실행할 수 있다.
  - 소스 코드 수정 시 변경 사항을 감지하여 자동으로 리로딩한다.
  - 만약 Jekyll이 설치되어있지 않다면 `gem insatll jekyll` 명령어를 통해 설치할 수 있다.
4. 💾 `jekyll.yml`
  - Jekyll의 설정 파일.
  - 프로젝트의 루트 디렉토리에 위치해있다.
  - YAML(YAML Aint Markup Language)형식으로 이루어짐.
  - 사이트, 테마, 플러그인, 데이터 디렉토리, 포스트 기본 경로 등에 대해 설정할 수 있다.


다음 포스팅에서는 선배가 제안했던 **gatsby에** 대해 알아보고자 한다.


---
<!--
###### 서버에 대하여 간단히 이해하기
우리가 프로그램을 만들 때 인터넷을 이용해서 다른 곳의 데이터를 가져와 보여주거나, 다른 곳에서 보내온 데이터를 우리 컴퓨터에 저장하는 경우가 많이들 있다. 이렇게 다른 곳에 있는 단말에 데이터를 달라고 요청하는 프로그램을 **클라이언트**, 다른 고셍서 요청받은 명령을 처리해주는 프로그램을 **서버**라고 한다.

우리가 만든 프로그램을 인터넷에 연결하기 위해서는 단말기에 네트워크 카드가 달려있어야 한다. 두 개의 서로 다른 단말기에 모두 네트워크 카드가 들어 있다면 한쪽은 클라이언트, 다른 한 쪽은 서버 역할을 할 수 있다. 이 때 서버는 포트를 지정하여 그 포트로 요청을 받을 수 있다. 하나의 단말에서 사용할 수 있는 포트는 보통 0~65535중 하나를 지정해서 사용하고, 보통 아래와 같이 포트의 범위가 구분된다.
| 포트 번호   | 설명   |
|-------|-------|
| 0~1023 | 잘 알려진 포트 |
| 1024~49151 | 등록된 포트 |
| 49152~65535 | 동적 포트 |

윈도우나 안드로이드 같은 OS가 시작될 때는 이미 잘 알려진 포트에서 대부분을 사용한다. 따라서 우리가 직접 만드는 서버 프로그램은 보통 1024번 이상의 포트 번호를 사용한다.

서버를 만들어 실행하면 클라이언트로부터 요청을 받아 처리하게된다. 또한 많은 경우에, 서버는 데이터베이스에 연결할 수 있도록 구성되기 때문에 클라이언트에서 보내온 데이터를 저장하거나 저장된 데이터를 조회한 후 클라이언트에 보내준다. 서버 중에서 우리가 많이 사용하는 웹 브라우저에서 접속하는 서버를 **웹 서버**라고 하고, HTTP 프로토콜을 사용한다.

<details>
<summary>프로토콜이란</summary>
    데이터를 서로 어떤 형태로 주고받을 지 정한 것. 간단하게 말하면 데이터의 형태.
</details>
-->

#### Gatsby란 뭘까? (작성 중) {#what-is-gatsby}

Gatsby도 앞선 포스팅에서 설명한 Jekyll과 같이 정적 웹 사이트 및 애플리케이션 빌드를 위한 프레임워크 중 하나다.

다른 점은 Jekyll은 Ruby 언어를 사용하였지만, Gatsby는 React를 사용하였다.
React를 이용하였기에 컴포넌트의 재사용성을 활용할 수 있다는 장점이 있다.

##### 특징
- React 기반
- 정적 사이트 생성
- 데이터 소스 플러그인 사용 가능
- GraphQL 쿼리 사용 가능
- 등등!


##### 여담..
사실 나는 직접 만들어보며.. 부딪히며 깨닫는게 많다.

일단 해보자!!
[참고 링크](https://devfoxstar.github.io/web/github-pages-gatsby/)

##### node, npm 재설치
gatsby 설치 시 node버전을 18이상 요구하여 아래 커맨드로 node, npm을 재설치함.
```bash
sudo rm -rf /usr/local/bin/npm /usr/local/share/man/man1/node* /usr/local/lib/dtrace/node.d ~/.npm ~/.node-gyp /opt/local/bin/node /opt/local/include/node /opt/local/lib/node_modules
sudo rm -rf /usr/local/lib/node* ; sudo rm -rf /usr/local/include/node* ; sudo rm -rf /usr/local/bin/node*
sudo apt-get purge nodejs npm

sudo apt install -y nodejs npm
sudo npm cache clean -f

sudo npm install npm
sudo npm install -g n
sudo n stable

node --version
npm --version
```

##### node, npm 재설치 in Mac
```bash
brew uninstall --ignore-dependencies node
brew cleanup
brew install node
```

##### Gatsby 설치
```bash
npm install -g gatsby-cli
```

##### Gatsby 프로젝트 생성
하단 링크에서 원하는 테마를 선택한다.

https://www.gatsbyjs.com/starters/

원하는 테마를 골랐다면 아래 커맨드를 이용해 설치해준다.
```bash
gatsby new {프로젝트명} {테마 경로}
```
나의 경우에는 `gatsby-starter-datocms-homepage` 테마를 이용했다.
```bash
gatsby new gatsby-starter-datocms-homepage https://github.com/gatsbyjs/gatsby-starter-datocms-homepage
```

##### 로컬 서버에서 구동
```bash
gatsby develop
```

## 임베디드 기초 강의 노트 {#embedded}

[오제이 튜브의 임베디드 강의 영상](https://www.youtube.com/watch?v=qiEqkPlMgt0&list=PLz--ENLG_8TNjRg1OtyFBvUyV4PHaKwmu)을 보고 정리한 내용입니다. 필요하신 분께서는 자유롭게 참고하세요🙂

1. [큰 그림 그리기](#lecture-1)
2. [칩에 대하여](#lecture-2)
3. [전기 기본 상식](#lecture-3)
4. [GPIO](#lecture-4)
5. [코드 분석하기](#lecture-5)

---

### 1강. 큰 그림 그리기 {#lecture-1}

#### 1-1강. 임베디드의 큰그림 그리기

1. 전기 전자 양자역학
2. 반도체, 트렌지스터
3. 2진수 부울대수
4. AND OR NOT 등등
5. 컴퓨터 구조 완성

- 트렌지스터 : 전기로 2진수를 표현할 수 있는 소자. (CPU에 트렌지스터가 겁나 많이 들어있음.)
- CPU, 메모리, 하드디스크를 합쳐서 컴퓨터로 동작한다.

##### 용어 차이

- CPU : 트렌지스터가 집약되어 있고, 계산할 수 있는 장치. 빨리 계산하기 위해 임시로 저장하기 위한 **레지스터**까지 다 포함을 한 거임. (컴퓨터로 돌리려면 메모리랑 하드디스크가 추가로 필요.)
- MPU : 계산하고자 하는 장치와 레지스터(계산 속도를 위한 임시 저장 장치)가 하나의 칩 안에 있으면 MPU. 인텔 코어 프로세서, 암코어 이런건 다 MPU.
- MCU : 임베디드 공부할 때 쓰는 ARM 코어같은건 MCU라고 한다. (리모컨은 램이나 하드디스크를 넣을 수 없다. 그럴 때 ARM사에서 설계한 째꼬마난 메모리, 하드를 다 합해서 하나의 칩으로 만듦)
- 범용 컴퓨터 : 일반 PC, 랩탑. 특수한 목적이 아닌 경우.

정리하자면,<br>-> 계산 + 레지스터 = CPU<br>-> 그런 기능을 하나의 칩으로 만든게 MPU<br>-> 거기에 메모리랑 저장장치를 하나의 칩으로 모아서 만든게 MCU

ARM코어를 사용한다는 말은 ARM사에서 만든 칩을 사서 STM이라는 회사에서 사서 flash memory, gpio를 제어할 수 있도록 하나의 칩으로 만든걸 또 MCU라고 부른다.

#### 1-2강. 임베디드 개발자가 하는 일

임베디드 개발물 개발 과정

1. 회로도 그리기
2. 아트웍 작업 (PCB 모양을 만드는 프로그램, 산출물 : 거버파일)
3. 거버파일 생성

- 거버파일이란 PCB 기판 제작하는 기계가 알아먹는 파일을 말함.

5. 업체에 전달 -> PCB 기판 제작
6. PCB가 나옴
7. 부품 구입 진행
8. 부품 실장 (기판에 부품 붙임. 테스트보드는 사람이 일일이 붙여줌.)
9. 보드를 받는다. => 우리는 이게 있어야 코딩을 해서 넣을 수 있음. 유튜버분이 파는게 바로 이거 ㅋㅋ
10. 기본 테스트 -> 여기까지가 hw 개발자가 하는 필수 코스
11. 소프트웨어 올려서 테스트
12. 특정 부품들과 잘 동작하는지 확인. (꽤 오래 걸림)

그래서, 임베디드 SW 개발자는 <strong>하드웨어 디버깅도 할 줄 알아야하고, 하드웨어 이슈도 어느정도 볼 줄은 알아야 한다!</strong> (간단한건)<br>운영체제 자체도 내가 구현해서 올려야하는 그런 일들을 임베디드 개발자가 한다.

---

### 2강. 칩에 대하여 {#lecture-2}

#### 2-1강 어떤 칩을 골라야 할까?

##### 칩은 어떻게 고를까

고려사항 1. 양산이냐 샘플이냐

- 양산일 경우

1. 단가
2. 수급이 원활한가
3. 안정성이 괜찮은가(사람들이 많이 사용하는 칩)
4. 조건이 맞는가(성능, 소비전력, 온도 조건)
5. 구현의 용이성(샘플 보드가 있는가, 만들어진 회로도가 있는가)

- 샘플, 과제용일 경우

1. 쉽게 구현할 수 있는가
2. 샘플 보드가 있는가
3. 모듈이 구하기 쉬운가

- 그 외

1. 내가 사용해본거
2. 시행착오 끝에 알아낸 제품

##### 칩에 대한 공부

**AVR**

아트멜이라는 회사에서 만든칩이다.<br>AVR칩은 달나라간 우주선에 달린 칩!!<br>MCU의 개념을 이 회사에서 처음으로 만들었다.<br>Register, ADC, UART, Timer, CPU를 한 번에 담고있는 칩.

**특징**은 아래와 같다

- PIC보다 처리 속도가 빠름

- 자원이 풍부함.

- ISP 지원 (In System Programming. 옛날에는 프로그래밍한걸 넣으려면 별도의 기구가 필요했는데, I2C나 SPI통신이나 UART통신을 이용해 프로그래밍한 걸 넣을 수 있게 해주는 기능. -> 임베디드에서 C언어를 쓰게 된 배경이기도 함.)

- PIC보다 4배 빠르고 8051보다 10배 빠르다.

  - 8051은 인텔에서 만든 MCU
  - PIC(Peripheral Interface Controller)은 미국에서 마이크로칩 사에서 만든 MCU

- ARM 은 1990년대 초에 발표했고, 무려 32비트를 지원했다. 32비트인데도 불구하고 가격이 싸고 소비전력도 적다!!!

  - ARM사는 CPU 설계만 하고, 반도체 회사(ex. STM)들이 이 CPU를 사서 MCU로 만들어 판다~
  - 성능 : ARM Cortex-M0 &lt; Coretex-M4 &lt; Coretex-M7
  - ARM은 8비트 마이크로 컨트롤러 시장에서부터 위로는 DSP시장까지 점령했다.
  - 이 강의에서는 M3모델을 쓸건데, 가장 먼저 발표된 모델이다.

**반도체 회사**에는 아래와 같은 애들이 있다.

- STM
- NSXP
- Atmel
- TI

근데, **ARM이 대세인 이유**가 뭐야?

1. 제조사가 아님. (엔비디아가 인수에 실패하기도 함.ㄷㄷ)

- 라이선스를 받아서 동일하게 사용
- 개발 비용이 적게 들어서 가격이 싸짐

3. 가격이 싸다.

- 구조가 간단하고 + 위의 이유로

5. 소비 전력이 적다.
6. 칩 면적이 작다.

- 적은 트랜지스터 사용
- 소형화에 유리, 발열 문제도 적음

8. 고성능 32bit!!

**모델명**을 볼 때는 이런 특징이 있다 참고.

- A : 고성능
- R : 고성능 실시간 처리 목표
- M/L : 저가형

**STM사 제품** 보는 방법<br>ex) STM32F103C8T6 -> STM32 F 103 C 8 T 6

- STM32 : 그냥 네이밍
- F는 플래쉬 / L1이면 저전력, F1이면 범용, F2면 고성능
- 1xx : Cortex-M3을 의미
- C는 핀 수 48/49pin을 가진다. / V가 오면 100pin을 의미.
- 8 : 내부 플레쉬 용량이 65kB
- T : LQfP 패키지 모양 종류
- 6 : 동작 온도가 -40도에서 85도까지 동작한단 의미.이러한 정보는 칩 데이터시트에 설명이 되어있는 것 같다.

##### 앞으로 배울 것들

1. 기본 전기 상식 : 내 보드를 태우는 방법!, 교류/직류의 개념 등
2. 데이터 시트 보는 방법
3. 회로도 보는 방법
4. 오실로 스코프 사용 방법
5. 테스터기 사용 방법

---

### 3강. 전기 기본 상식 {#lecture-3}

#### 전기 기본 상식

**최소한의 전기를 알아야 하는 이유**

> 1\. 죽지 않기 위해서, 아프지 않기 위해서 <br>2. 내 보드를 태워먹지 않기 위해서, 돈을 절약하고, 선임한테 욕 안먹기 위해서 <br>3. 이거 몰라서 실무에서 고생하는 경우가 있음. <br>4. 일상 생활 할 때도 도움이 됨 <br>5. 자동차 튜닝에도 도움이 됨(?ㅋㅋ) <br>6. 테스터기, 오실로 스코프 등등을 잘 사용하기 위해서

#### 기초 상식

1. 부품이 견딜 수 없는 전압이 가해지면 부품은 타버린다.

- 110~220v를 가해줘야 된다고 하면 그거보다 높은 전압을 주면 안된다.
- 전압 차가 난다는 건 물기둥의 높이가 달라 한쪽으로 쏠리듯이, 결론적으로 <strong>힘의 차이!!</strong>가 나게된다.(물기둥 사이에 서있는 꼬마아이를 생각해보면, 물에 휩쓸려 죽는다~)
- 사실, 물은 아니고 발전소에서 터빈을 돌려서 전기를 만들고 → 자유전자가 많은 곳에서 적은 곳으로 흐르는 특성이 있다.
- 발전소 → 변전기 → RST 삼상(선 3개가 옴) + N상 → 가정 공급 220v → 아답터 5v

2. 전류가 뭘까?

- 알고보니 마이너스 전자가 흐르는 것의 반대 방향(+ → -)이 전류의 흐름이다.![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/image.png)

  ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img.png)

. 대부분의 기기들은 자기가 필요한 A(암페아)만큼 가져다 쓴다.즉, V를 맞추고, A는 넉넉하게 쓰는 경우가 대부분이다. (예외도 있긴 함)

- 예를 들어 청소기 아답터에 24V 3A, 청소기에 24V 2A라고 써져있으면 청소기는 아답터로부터 2A만큼 빨아들인다.근데, 아답터에 24V 1.5A, 청소기에 24V 2A 면 **고장난다**.

3. `W == A * V` : 힘 = 전류 \* 볼티지 → 볼트가 엄청높네! 근데 암페아가 엄청 낮어 그러면 그렇게 쎈놈은 아니다~ 이런걸 알 수 있음`Kwh == A * V * 3600 * 1000` : 키로와트시 = 전류 \* 볼티지 \* 3600(한시간) \* 1000(키로)
4. 아래 이미지를 보고 해석해보자.

![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_ext.png)

- 정격입력의 `100-240V~`표시는 100V~~240V의 교류를 입력받을 수 있다는 의미다. 구멍만 맞으면 110볼트 나라에서도 꽂을 수 있다~~ 이런 의미. 그리고 0.15암페어를 땡겨다 쓴다.
- 출력은 6V 직류로 출력하고, 최대로 공급할 수 있는 암페아는 0.8A라는 걸 의미한다.

5. 함 더 해석해보자.

   ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_1.png)

   입력은 100~240볼트 교류, 아웃풋은 12볼트 직류에 5.0암페아만큼 최대로 공급 가능하다는걸 의미한다. → 엄청 강력한거임! 노트북이나모니터정도?

> <strong>🤔 아답터가 뭐냐면<br></strong>
>
> ![](/assets/img/tistory/2023-10-31-embedded-basic-3-electricity/img_2.png)
>
> \- 직류(DC) ; 전류의 흐름과 전압이 일정함<br>- 교류(AC) : 전류의 흐름과 전압이 바뀜
>
> 대부분의 임베디드 전자제품은 직류를 사용한다. 아답터는 교류 전류를 직류로 바꿔주는 놈이다. (컨버터. 반대로 직류를 교류로 바꾸는건 인버터)<br>어떤 장치든 아답터가 필요하다. 눈에 안보이면 내부에 달려있는거다.

##### 그라운드

발전소 → 변전기 → **R**ST**N** → 콘센트 → 아답터 → + <strong>-</strong> → 보드 => 그럼 여기서 보드에서 되돌아가는 -는 어디로 돌아갈까?

바로, 변전기로 다시 돌아간다고 한다! 그럼 결국 발전소를 향해서 간다~

**그라운드**는 회로에서 마이너스를 의미한다.

근데 그라운드가 무조건 0V라는 보장은 없다.

+가 5볼트이고, -가 2볼트이면 통로에는 3볼트가 흐른다.

그래서 통로에 3볼트가 흐른다고 해서 -가 무조건 0볼트라고 볼 수 없다.

**접지**란 플러스와 마이너스 사이에 접지(그라운드, 땅에 연결됨)를 두어서 그쪽으로 흐르게 하는 것.

안두면 누전 등의 상황이 발생해서 잔여 전류가 남았을 때 사람 손이 닿으면 아프다~

##### 마이너스 전압

마이너스 전압은 하나의 기준점에서 그 아래 전압을 가질 때를 의미한다. 꼭 기준점이 0V는 아니다.

#### 중간 정리!

1. 높은 전압을 가하면 고장!
2. 모든 가전 기기는 직류에서 동작한다.
3. 직류에서 쁠 마 반대로 연결하면 고장난다.
4. 교류에서는 반대로 연결해도 된다.

##### 콘센트는 왜 거꾸로 꽂아도 될까?

교류 전원은 전류의 방향이 주기적으로 반복되는 전력 형태를 말한다.

교류 전원은 시간에 따라 전류의 방향이 바뀌는데, 이러한 특성 때문에 콘센트와 플러그는 특정한 전기적 극성을 가지지 않고 양쪽 모두에서 전류를 받거나 제공할 수 있도록 설계되어있다.

반면에 직류 전원의 경우에는 플러스와 마이너스의 극성을 지켜야 올바르게 작동하거나 손상을 방지할 수 있다.

##### 콘센트 양쪽에 젓가락을 꽂고 한 쪽만 잡으면 죽을까?

양쪽을 잡으면 난 죽는다. 우리 몸은 도체다. 전류가 흘러서 몸에 에너지가 발생하고, 에너지땜에 타서 죽음.

한쪽도? 죽을 수 있다! 발전소로 돌아가는 방향이 아니라, 발전소에서 오는 방향의 젓가락을 잡았는데(1/2 확률) 방바닥이 접지가 돼서 0V여서 전류가 통해버리면 죽는다.

근데? <strong>두 개를 잡아도 살 수도 있다.</strong>

→ 차단기가 50A이상 흐를 때 차단시켜버리는 경우에는 우리 몸에 50A이상 흐르지 않는다.

→ 혹은 퓨즈(일정 이상의 전류가 흐르면 퓨즈가 타버려서 내부 줄을 끊어서 전류 흐름을 막아버림)가 전류를 차단시킬 경우도 있다.

##### 쇼트란?

건전지를 보면 플러스극과 마이너스극이 있다.

마이너스극과 플러스극을 전선 하나로 이어버리면 → 점점 전선이 말도안되게 뜨거워진다 → 이걸 쇼트가 났다고 한다.

회로 중간에 저항이 있으면 쇼트가 나지 않는데, 중간에 물에 의해서 저항 없이 전류가 흐르던.. 오실로스코프로 찍어서 흐르던... 해서 **저항 없이 전류가 흐를 경우에는 전류가 무지막지하게 흐르면서 전선이 버티지 못하고 타버리고 → 불이 나고 → 부품이 타고 → 보드가 사망**한다.

쇼트를 발생시키려면?

1. 물을 붓는다.
2. 테스터기나 프로브로 마구 쑤셔댄다.

보드를 망가트리려면?

1. 겨울에 털옷입고 정전기풀충한 뒤 맨손으로 보드 만지기
2. 도체 물체 위에 보드 올려놓기

의외로 많이 하는 실수

1. 전류(신호)는 전선이 연결되어야만 한다.
2. 피복이 벗겨지면 저항이 강해진다.

#### 전기 테스터기(멀티미터)

플루크사 멀티미터를 많이 쓰곤 한다. (근데 고가임 싼건 15 비싼건 100 ㅎㄷㄷ;)

---

### 4강. GPIO {#lecture-4}

#### 환경 구축

- 환경 구축 완료되는 시점 : 컴파일 + HelloWorld가 출력되는 상황 + 디버깅이 되는 상황

**STM32 Cube IDE**를 쓰는 이유?

1. 무료.
2. ST제품은 세팅만으로 기본 코드가 완성됨

---

#### STM32CubeIDE 프로젝트 생성

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.png)

##### STM32F103C8T6 칩 선택하기

![칩 선택](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_1.png)
<p class="img-caption">칩 선택</p>

![모델 선택](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_2.png)
<p class="img-caption">모델 선택</p>

PRODUCT INFO에서 칩에 대한 선택을 하고, 리스트에서 **동일한 모델명**을 갖는 애를 찾으면 된다.

![데이터 시트 다운받기](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_3.png)
<p class="img-caption">데이터 시트 다운받기</p>

추가로, 칩 선택 후 우측 상단에서 데이터 시트도 다운 받을 수 있음.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image4.png)

#### STM32F103C8T6 데이터 시트 까보기

![데이터 시트에 있는 점이 칩에도 있다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_15.png)
<p class="img-caption">데이터 시트에 있는 점이 칩에도 있다.</p>

![데이터 시트에 있는 점이 칩에도 있다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_16.png)
<p class="img-caption">데이터 시트에 있는 점이 칩에도 있다.</p>

칩은 암묵적으로 검정색 점이 있는 곳이 1번 핀이다.

칩에도 자세히 보면 점이 있다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image6.png)

자, 이제 다시 IDE로 넘어와서 Next를 누르면 아래와 같은 창이 뜨는데, 이름을 기입하고 Finish를 누른다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_4.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image7.png)

perspective now? 라는 다이얼로그가 뜨면 Yes를 누르고 기다린다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_5.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image8.png)

그럼 이렇게 생긴 유아이가 뜨고, 각 핀별로 기능을 쉽게 할당할 수 있다!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image9.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_6.png)

---

#### 이제 보드를 연결해보자

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.jpg)

ST Link로 연결하면 전원도 함께 들어간다. 이렇게 연결하면 된다.

#### 코드를 보자

ST 로그인을 안하면 아래와 같이 메세지가 뜨면서 코드가 생성이 안된다.

ST 계정 생성을 하고 로그인 한 뒤 Project > Generate Code를 선택한다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_17.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_18.png)

##### main.c 열어보기

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_7.png)

코드를 짤 때 주의할 점이 있는데, USER Code Begin Includes와 End Includes 사이에 내 코드를 넣어야 한다. 💥<strong>다른데에 넣으면 안된다!</strong>💥

ioc에서 GPIO설정 등을 바꾸고 `Ctrl`+`S`로 저장을 하고 제너레이트 코드하게되면 코드를 자동으로 만들어주는데, 저 위치에 넣은 코드가 아니면 다 날아간다. 그리고 주석을 한글로 달면 깨진다.

#### 맨 처음 타는 코드인 HAL_Init()에서부터 디버깅 해보기

main() 함수에 있는 HAL_Init() 함수 위치에 중단점을 찍고 디버그 버튼을 눌러서 디버깅을 해보자.

다이얼로그가 뜨면 OK를 누르고, 새로운 버전이 있는 것 같다~ 하면 NO, 그 다음에 파일 포함 여부에서는 OK를 누른다.

![만약 ST Link가 연결이 안되어있으면 이런 에러가 뜬다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_8.png)
<p class="img-caption">만약 ST Link가 연결이 안되어있으면 이런 에러가 뜬다.</p>

![OK를 누르면 업데이트하도록 다이얼로그가 뜨고, 그 창에서 ST Link 업데이트를 진행하면 이 에러는 사라진다.](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_9.png)
<p class="img-caption">OK를 누르면 업데이트하도록 다이얼로그가 뜨고, 그 창에서 ST Link 업데이트를 진행하면 이 에러는 사라진다.</p>

(만약 나중에 STLink Utility를 이용해 업데이트 하는 방법이 필요하다면 4강의 STDLink 커넥션하기를 다시 보자.)

이러한 에러를 다 해결하고 나면 디버깅 뷰로 바뀐다.

#### 핀 세팅하기

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_19.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_20.png)

ioc를 더블클릭해서 핀세팅 뷰로 바꾸고, System Core > SYS를 선택한다.

그리고 보통 **시리얼 와이어**를 선호한다. → **핀 2개만 이용해서(핀을 아껴서) 컨트롤 가능**해서.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image15.png)![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/99a40e2f-047c-4956-ae74-4e4a534e8049.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_10.png)

그럼 이렇게 우측 뷰에서 핀에 **하이라이트**가 된다. (이것이 바로 이 IDE의 장점!!!)

그리고 저장을 하고 Code generate를 하자.

디버깅을 해보기 위해서, 아까 말했던 HAL_Init(), SystemClock_Config() 에 중단점을 찍고,

while(1) 반복문 안에는 헬로월드를 찍을 수 없으니, HAL_Delay를 통해 딜레이를 줘보자. 그 결과는 아래와 같다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_11.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image17.png)

임베디는 운영체제가 없는 코드를 짜게 되고, 우리가 직접 운영체제를 짜게 되는데

임베디드는 while문 하나, 루프 하나에서 다 돈다고 보면 된다.

우리는 직접 운영체제를 짜기 때문에 컴파일러가 다르다.

#### GPIO를 제어해보자.

우선 회로도를 한 번 보자. (회로도는 키트 구매자에게 제공되는 pdf라서 첨부하지 않았습니다.)

가운데 나와있는 CPU 회로도를 보면 1~24번 핀까지 그려져 있는데, 저 핀이 우측 데이터 시트에서 봤던 핀 번호랑 동일한거다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image18.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_12.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image5.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_13.png)

LED를 한 번 연결해볼건데, LED는 핀 중 PC13이라는 GPIO를 제어하면 되고, LED는 보드상에서 D2라는 표시가 되어있는 곳에 있다. D2는 아래 그림에 표시해두었다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_21.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_22.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image20.png)

##### 이제 PC13이라는 핀을 제어해보자.

PC13핀을 누르고 GPIO_Output을 할당한다.

카테고리에서 GPIO를 선택하고, 해당 핀을 선택하면 하단에 Configuration을 설정할 수 있게 된다.

그럼 아래 그림과 같이 항목을 선택해준다. 각 항목이 선택된 이유는 다음 강의에서 설명해주신다고 함.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image21.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_23.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_24.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_25.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image23.png)

그 다음 세이브하고 제너레이트 코드한다.

(시청자 질문) DMA도 예외로 볼 수 있지 않냐?

DMA로 와도 내부 인터럽트로 확인이 가능하다.

startup_stm32f103c8tx.s를 보면 어셈블리 코드가 있고

stm32f1xx_It.c를 보면 인터럽트 함수가 있다. 이 코드에 핸들러가 있다고 치면, 어셈블리 코드에 매핑이 되어있다.

이건 나중에~ 설명해준다고 하심

##### 핀 제어 코드

HAL_GPIO_WritePin() 함수를 이용해 핀을 제어할 것이다.

```c
HAL_GPIO_WritePin(GPIOx, GPIO_Pin, PinState);
```

- `GPIOx` : 핀 그룹
- `GPIO_Pin` : 핀 넘버
- `PinState` : 할당할 핀의 상태

어떤 값을 적어줘야 하는지는 헤더파일을 보면 되는데, 헤더쪽에는 아래와 같이 정의가 되어있다. (아까 내가 추가하고 빌드해서 생긴 코드!)

```cpp
/* Private defines -----------------------------------------------------------*/
#define GPIO_LED_Pin GPIO_PIN_13
#define GPIO_LED_GPIO_Port GPIOC
```

저기 적혀있는 GPIO_PIN_13도 어딘가에 디파인되어있는 애다.

그리고 모두 비트연산을 하고있는 것이다.

```c
#define GPIO_PIN_13 ((uint16_t)0x2000) /* Pin 13 selected */
```

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_14.png)

→ 0x2000을 헥사로 까보면 13번째 비트에 1이 들어가있는걸 볼 수 있다.

그래서 결과적으로 추가할 코드는 아래와 같다

```c
while (1)
{
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 1/* HIGH */);
    HAL_Delay(100);
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 0/* LOW */);
    HAL_Delay(100);
}
```

---

#### 결과물!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img.gif)

#### GPIO Input을 이용해 스위치로 LED 컨트롤하기

우선 회로도를 보면, PA0이라는 핀을 Input으로 사용하겠다고 표시해두었다.

ioc로 가서 PA0에 GPIO_Input을 할당한다.

그리고 아래와 같이 Configuration을 설정하고 저장한다.

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_26.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_27.png)

<strong>![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/image25.png)루프 내 코드</strong>

```c
if (!HAL_GPIO_ReadPin(GPIO_SW_GPIO_Port, GPIO_SW_Pin)) {
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 0/* LOW */);
}
else {
    HAL_GPIO_WritePin(GPIO_LED_GPIO_Port, GPIO_LED_Pin, 1/* HIGH */);
}
HAL_Delay(100);
```

##### 결과!

![](/assets/img/tistory/2023-10-31-embedded-basic-4-gpio/img_1.gif)

다음 시간에는 코드 분석을 해보고, 라이브러리 안쓰고 직접도 해보고~ 할 것이다.

---

### 5강. 코드 분석하기 {#lecture-5}

#### HAL 드라이버 분석하는 법

지난 시간에 HAL을 이용해서 뭘 했었냐면,

- main()함수 내부에 HAL_Init() 함수를 호출하는 부분에 중단점을 찍었었다.
- 딜레이를 줄 때 HAL_Delay()함수로 딜레이를 주기도 했다.
- 핀을 제어할 때에는 HAL_GPIO_WritePin()을 이용해서 제어했었다.

이번 시간에는 HAL 드라이버에 의존하지 않고, **순수하게 내 코딩만으로 Write 기능을 구현**해보는 것이 목적이다.

임베디드는 코드는 몇 줄 안되지만, 내가 그 과정을 이해하고 코드로 표현하기까지는 수많은 시간이 필요하다. (알아야 될 지식이 참 많다...)

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/1.png)

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img.png)

(알아만 두기) 우리 프로젝트는 Startup 디렉토리 하위에 있는 어셈블리 코드인 startup_stm32~.s 파일에서 시작한다.

#### 코드 분석 시작!

##### `HAL_Init()`의 `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()`

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_1.png)

- `PREFETCH_ENABLE`이 뭔진 모르겠지만, 값이 True이면서, `STM32F103xB`칩에 해당하므로 안쪽 defined 문에도 걸려서 `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()` 함수를 실행하게 된다.
- `__HAL_FLASH_PREFETCH_BUFFER_ENABLE()` 함수 정의부는 아래와 같다.

<strong>😫 아~ 뭐라는거야~~</strong>

- ` #define __HAL_FLASH_PREFETCH_BUFFER_ENABLE() (FLASH->ACR |= FLASH_ACR_PRFTBE)`
- 잘 모르지만, 이대로 둘 순 없다. 우리는 IDE가 제공해주는 죠~은 기능을 활용하기 위해 (Ctrl+클릭)과 grep 대신 사용하는 (Ctrl+H)를 이용해서 쫓아갈 수 있다! 결과는 아래와 같다.이걸 통해 알 수 있는 것은, 결과적으로 `FLASH`는 `0x40022000` 번지를 조작한다는 것이다.
- ` #define __HAL_FLASH_PREFETCH_BUFFER_ENABLE() (FLASH->ACR |= FLASH_ACR_PRFTBE) #define FLASH ((FLASH_TypeDef *)FLASH_R_BASE) #define FLASH_R_BASE (AHBPERIPH_BASE + 0x00002000UL) /*!< Flash registers base address */ #define AHBPERIPH_BASE (PERIPH_BASE + 0x00020000UL) #define PERIPH_BASE 0x40000000UL /*!< Peripheral base address in the alias region */`

근데, 이렇게 하나하나 트래킹하지 않더라도 값을 알 수 있는 방법이 있다!

디버깅 모드일 때 탭에서 Expressions탭에서 식을 입력하면 값을 알 수 있다!!

![디버깅 모드일 때 Expressions 탭 이용하기](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_2.png)
<p class="img-caption">디버깅 모드일 때 Expressions 탭 이용하기</p>

- 그렇다면, `FLASH->ACR`이란?

  ![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_3.png)

  주소값을 찍어보니 위에 FLASH와 동일하다.

- 그럼, `FLASH_ACR_PRFTBE`이란? 16!

  ![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_4.png)

- 찾은 값을 대입 하면 아래와 같다.

- `*(40022000) |= 16; *(40022000) = *(40022000) | 16;`

- `#define FLASH ((FLASH_TypeDef *)FLASH_R_BASE)` 문장에서 쓰인 FLASH_TypeDef 정의부를 보면 구조체 내용이 아래와 같다.FLASH의 주소가 `0x40022000`이지만 `0`이라고 가정했을 때, (10진수 기준)

  - **0번지 : ACR 세팅 번지**
  - 4번지 : KEYR 세팅 번지
  - 8번지 : OPTKEYR 세팅 번지
  - 12번지 : SR
  - 16번지 : CR
  - 20번지 : AR
  - 24번지 : RESERVED
  - 28번지 : OBR
  - 32번지 : WRPR<br>그러므로, FLASH->ACR을 하면 0번지에 접근이 된다.

- ` typedef struct { __IO uint32_t ACR; __IO uint32_t KEYR; __IO uint32_t OPTKEYR; __IO uint32_t SR; __IO uint32_t CR; __IO uint32_t AR; __IO uint32_t RESERVED; __IO uint32_t OBR; __IO uint32_t WRPR; } FLASH_TypeDef;`

- 추후, FLASH의 OBR에 4값의 세팅이 필요하다 하면, `FLASH->OBR|=4`를 이용하면 된다.

- FLASH의 실 주소인 `0x40022000` 기준으로 번지수를 다시 정리해보면

  - 4002200**0**번지 : `FLASH->ACR`
  - 4002200**4**번지 : `FLASH->KEYR`
  - 4002200**8**번지 : `FLASH->OPTKEYR`
  - 400220**0c**번지 : `FLASH->SR`
  - 400220**10**번지 : `FLASH->CR`
  - 400220**14**번지 : `FLASH->AR`
  - 400220**18**번지 : `FLASH->RESERVED`
  - 400220**1C**번지 : `FLASH->OBR`
  - 400220**20**번지 : `FLASH->WRPR`

- `#define __IO volatile`란? 최적화를 방지하는 용도의 키워드.최적화는 컴파일러가 한다. `int a = 3; a = 7; a = 3; a = 12;` 이런 코드가 있다고 해보자. `printf("%d\n",a);`로 출력했을 때, 우리 똑똑이 컴파일러는 `int a = 12;` 로 줄여서 생각해버린다.`*a=0x03; a|=1; a|=0; a|=1; a|=0;` 이런 식으로 제어를 했다고 치자.<br>우리 헛똑똑이(?) 컴파일러는 `*a=0x03; *a=0;`만 놔두고 나머지 수행을 빼버린다.

- 또 이런 경우도 있다.<br>`a=3; while() {if (a) { ... }}`이런 코드에서 a는 3일 수 밖에 었으니, `if (3) { ... }`이렇게 바꿔버리는 것이다!<br>임베디드에서는 최적화 방지가 필요하다.

- 그런데, GPIO를 제어한다고 생각해보자.

- <strong>최적화를 왜 방지해??</strong> 🙄

##### 분석한 코드 정리

`(FLASH->ACR|=FLASH_ACR_PRFTBE)`는 아래와 같다.

```c
volatile unsigned int *reg = 40022000;
*reg |= 16;
```

- 여기서 16은 왜 16이야?

  - `FLASH_ACR_PRFTBE`를 따라가보면 `(0x1UL << 4U)`를 의미한다.
  - U는 unsigned를 의미한다. 그러니까 `1<<4`와 같다. 1을 옆으로 4칸 밀면 0001 0000이므로, 10진수로 16이라는 값을 가지게 된다.

#### 데이터 시트와 연동해서 보자.

데이터 시트에서 ACR을 한 번 검색해보자.

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_5.png)

- 구조체가 왜 그렇게 짜여져있는지, 데이터 시트에 적힌 구성과 함께 보면 이해된다!

좀 더 넘기다 보면...

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_6.png)

- ACR의 역할에 대해서도 설명해주고 있다.
- 프리페치를 on/off하고, 메모리 액세스 시간 제어할 때 사용하나보다~ 정도 이해하고 넘어가자.

또 넘기다 보면

![](/assets/img/tistory/2023-10-31-embedded-basic-5-code-analysis/img_7.png)

- ACR의 약자도 알게된다! Access Control Register였구나!
- 아까 우리가 `1<<4`연산을 했었는데, 그 연산을 똑같이 해보면, 하늘색 표시한 `PRFTBE`가 그에 해당한다.
- 그리고 그 `PRFTBE`는 프리패치 버퍼를 활/비활성화하는 역할을 한다.

#### 결론적으로 이 코드가 의미하는 것은

플래시 메모리의 프리패치 기능을 활성화 했다. 각 부품마다 속도가 다른데, CPU가 가장 빠르고 그 외에 레지스터, 램, 하드디스크, 이런 애들도 있다.

CPU &lt;-> Register &lt;-> RAM &lt;-> HardDiskDrive &lt;-> FlashMemory(SSD)

윈도우는 하드디스크에 저장되고, 전원을 누르는 순간 하드디스크에 있는 메모리가 램으로 올라온다. 그리고, 자주 사용되는 것은 CPU 내부의 레지스터에 등록해서 사용한다. cpu와 램에 접근하는 것이 선이 몇가닥이냐에 따라서 32bit..이런 비트가 결정된다.

램과 하드디스크 간에는 굉장히 속도가 느리다. 우리는 추가로 플래쉬 메모리를 사용하는데, 이건 속도를 보완하기 위해서 사용한다. 플래쉬 메모리에 있는 무언가를 가져와서 빨리 돌리게 하기 위한 기능이 프리패치구나~라고 이해할 수 있다.

#### 컴퓨터 배경지식이 중요하다.

위에 설명한 구조에 대해서 텍스트 파일을 열고, 편집하는 과정을 정리해 둘테니 참고하자.

> **텍스트 파일 편집 과정**<br><br>1. 사용자가 텍스트 편집 프로그램을 실행하면, 운영 체제는 하드디스크에서 해당 프로그램의 실행 파일을 찾아와 RAM으로 복사함. <br>2. CPU는 RAM에 있는 텍스트 편집 프로그램의 명령어를 실행하여 프로그램을 시작하고, 필요한 계산을 수행함. <br>3. 사용자가 편집하려는 텍스트 파일을 열면, 하드디스크에서 파일을 읽어와 RAM으로 로드(파일 내용 임시로 저장)함. <br>4. 사용자가 텍스트를 편집하면, RAM에 있는 데이터가 레지스터로 이동하여 계산 및 편집 작업이 수행됨. <br>5. 사용자가 저장 버튼을 클릭하면, 수정된 텍스트 데이터가 다시 RAM으로 이동하고, 이후 하드디스크 또는 플래시 메모리에 저장됨. <br>6. 텍스트 편집 작업이 완료되면, CPU는 프로그램을 종료하고 RAM에 저장된 데이터를 정리(사용한 메모리 공간 해제)함.<br><br>정리하자면, CPU는 중앙에서 모든 명령을 제어하고 데이터를 처리하는 핵심 역할을 하며, 하드디스크와 RAM은 데이터의 저장과 임시 보관을 담당하고, 레지스터는 중간 결과를 저장하는 데 사용된다.
